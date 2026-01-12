import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
// Use a consistent secret key or fallback for development
const SECRET_KEY = process.env.CACHE_SECRET || 'cyberaware_secure_cache_key_32b_'; 
const KEY = crypto.scryptSync(SECRET_KEY, 'salt', 32);

interface CacheItem {
  value: string; // Encrypted string
  iv: string;
  authTag: string;
  expiry: number;
}

class SecureCache {
  private cache: Map<string, CacheItem>;

  constructor() {
    this.cache = new Map();
  }

  private encrypt(text: string): { encrypted: string; iv: string; authTag: string } {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');
    return { encrypted, iv: iv.toString('hex'), authTag };
  }

  private decrypt(encrypted: string, iv: string, authTag: string): string | null {
    try {
      const decipher = crypto.createDecipheriv(ALGORITHM, KEY, Buffer.from(iv, 'hex'));
      decipher.setAuthTag(Buffer.from(authTag, 'hex'));
      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    } catch (error) {
      console.error("Cache decryption failed:", error);
      return null;
    }
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    const decrypted = this.decrypt(item.value, item.iv, item.authTag);
    return decrypted ? JSON.parse(decrypted) : null;
  }

  set<T>(key: string, value: T, options?: { customTTL?: number }): void {
    const ttl = options?.customTTL || 1000 * 60 * 10; // Default 10 mins
    const { encrypted, iv, authTag } = this.encrypt(JSON.stringify(value));
    this.cache.set(key, { value: encrypted, iv, authTag, expiry: Date.now() + ttl });
  }
}

export const llmCache = new SecureCache();