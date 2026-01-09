# CyberAware Chatbot Deployment Guide

## Overview

This guide provides comprehensive instructions for deploying the CyberAware chatbot system in production environments, including configuration, monitoring, and maintenance procedures.

## Prerequisites

### System Requirements

#### Minimum Requirements
- **Node.js**: 18.0.0 or higher
- **Memory**: 4GB RAM
- **Storage**: 1GB available space
- **Network**: Stable internet connection for LLM API access

#### Recommended Requirements
- **Node.js**: 20.0.0 or higher
- **Memory**: 8GB RAM
- **Storage**: 10GB available space
- **Network**: High-speed internet with low latency

### Dependencies

#### Core Dependencies
```json
{
  "dependencies": {
    "@openrouter/ai-sdk-provider": "^1.2.5",
    "ai": "^5.0.0",
    "lucide-react": "^0.454.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "zod": "3.25.76"
  }
}
```

#### Development Dependencies
```json
{
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "vitest": "^4.0.15",
    "playwright": "^1.45.3"
  }
}
```

## Environment Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```bash
# OpenRouter Configuration
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_MODEL=allenai/olmo-3-32b-think:free

# Chatbot Configuration
CHATBOT_MAX_HISTORY=50
CHATBOT_SESSION_TIMEOUT=1800000  # 30 minutes in milliseconds
CHATBOT_CACHE_TTL=3600000        # 1 hour in milliseconds
CHATBOT_RATE_LIMIT=60           # Requests per minute
CHATBOT_DEBUG=false

# Security Configuration
ENCRYPTION_KEY=your_encryption_key_here
SESSION_SECRET=your_session_secret_here

# Monitoring Configuration
ENABLE_METRICS=true
METRICS_RETENTION_DAYS=30
LOG_LEVEL=info

# Knowledgebase Configuration
KNOWLEDGEBASE_PATH=./knowledgebase
KNOWLEDGEBASE_AUTO_UPDATE=true
```

### Configuration Validation

```typescript
// src/lib/chatbot/config-validation.ts
import { z } from 'zod';

const ConfigSchema = z.object({
  openrouter: z.object({
    apiKey: z.string().min(1, 'OpenRouter API key is required'),
    baseUrl: z.string().url(),
    model: z.string().default('allenai/olmo-3-32b-think:free')
  }),
  chatbot: z.object({
    maxHistory: z.number().min(10).max(1000),
    sessionTimeout: z.number().min(60000).max(7200000), // 1 minute to 2 hours
    cacheTtl: z.number().min(300000).max(86400000),     // 5 minutes to 24 hours
    rateLimit: z.number().min(10).max(1000),
    debug: z.boolean()
  }),
  security: z.object({
    encryptionKey: z.string().min(32),
    sessionSecret: z.string().min(32)
  }),
  monitoring: z.object({
    enableMetrics: z.boolean(),
    metricsRetentionDays: z.number().min(1).max(365),
    logLevel: z.enum(['error', 'warn', 'info', 'debug'])
  })
});

export function validateConfig(): void {
  try {
    ConfigSchema.parse(process.env);
    console.log('Configuration validation passed');
  } catch (error) {
    console.error('Configuration validation failed:', error);
    process.exit(1);
  }
}
```

## Deployment Options

### 1. Vercel Deployment

#### Prerequisites
- Vercel account
- Git repository connected to Vercel

#### Steps
1. **Connect Repository**:
   ```bash
   # In Vercel dashboard, connect your GitHub/GitLab repository
   ```

2. **Configure Environment Variables**:
   ```bash
   # In Vercel project settings, add all required environment variables
   ```

3. **Build Configuration**:
   ```json
   // vercel.json
   {
     "version": 2,
     "builds": [
       {
         "src": "package.json",
         "use": "@vercel/nextjs"
       }
     ],
     "functions": {
       "src/pages/api/**/*.ts": {
         "maxDuration": 30
       }
     }
   }
   ```

4. **Deploy**:
   ```bash
   # Push to main branch triggers automatic deployment
   git push origin main
   ```

### 2. Docker Deployment

#### Dockerfile
```dockerfile
# Multi-stage build for production
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Copy built application
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./

# Install production dependencies only
RUN npm ci --only=production && npm cache clean --force

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Set ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Start application
CMD ["npm", "start"]
```

#### Docker Compose
```yaml
version: '3.8'

services:
  cyberaware-chatbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - OPENROUTER_API_KEY=${OPENROUTER_API_KEY}
      - CHATBOT_MAX_HISTORY=${CHATBOT_MAX_HISTORY}
      - CHATBOT_SESSION_TIMEOUT=${CHATBOT_SESSION_TIMEOUT}
    volumes:
      - ./knowledgebase:/app/knowledgebase
      - ./logs:/app/logs
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - cyberaware-chatbot
    restart: unless-stopped
```

### 3. Kubernetes Deployment

#### Deployment Manifest
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cyberaware-chatbot
  labels:
    app: cyberaware-chatbot
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cyberaware-chatbot
  template:
    metadata:
      labels:
        app: cyberaware-chatbot
    spec:
      containers:
      - name: chatbot
        image: cyberaware/chatbot:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: OPENROUTER_API_KEY
          valueFrom:
            secretKeyRef:
              name: chatbot-secrets
              key: openrouter-api-key
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: chatbot-service
spec:
  selector:
    app: cyberaware-chatbot
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer
```

## Monitoring and Observability

### Application Monitoring

#### Metrics Collection
```typescript
// src/lib/chatbot/monitoring.ts
import { performance } from 'perf_hooks';

export class ChatbotMonitor {
  private metrics: Map<string, number[]> = new Map();
  
  recordMetric(name: string, value: number): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(value);
  }
  
  getMetrics(): Record<string, { avg: number; min: number; max: number }> {
    const result: Record<string, any> = {};
    
    for (const [name, values] of this.metrics.entries()) {
      result[name] = {
        avg: values.reduce((a, b) => a + b, 0) / values.length,
        min: Math.min(...values),
        max: Math.max(...values),
        count: values.length
      };
    }
    
    return result;
  }
  
  startTimer(name: string): () => void {
    const start = performance.now();
    return () => {
      const duration = performance.now() - start;
      this.recordMetric(name, duration);
    };
  }
}
```

#### Health Check Endpoint
```typescript
// src/app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version,
    checks: {
      openrouter: await checkOpenRouter(),
      knowledgebase: await checkKnowledgebase(),
      cache: await checkCache()
    }
  };
  
  const isHealthy = Object.values(health.checks).every(check => check.healthy);
  
  return NextResponse.json(health, {
    status: isHealthy ? 200 : 503
  });
}

async function checkOpenRouter(): Promise<{ healthy: boolean; responseTime?: number }> {
  try {
    const start = Date.now();
    // Test OpenRouter connection
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`
      }
    });
    const responseTime = Date.now() - start;
    
    return {
      healthy: response.ok,
      responseTime
    };
  } catch (error) {
    return { healthy: false };
  }
}
```

### Logging Configuration

#### Structured Logging
```typescript
// src/lib/chatbot/logger.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

export default logger;

// Usage in chatbot components
logger.info('Chatbot started', { version: process.env.npm_package_version });
logger.error('LLM API error', { error: error.message, stack: error.stack });
```

### Performance Monitoring

#### Response Time Tracking
```typescript
// src/lib/chatbot/performance.ts
export class PerformanceTracker {
  private responseTimes: number[] = [];
  private errorCount = 0;
  private requestCount = 0;
  
  trackResponseTime(duration: number): void {
    this.responseTimes.push(duration);
    this.requestCount++;
    
    // Keep only last 1000 measurements
    if (this.responseTimes.length > 1000) {
      this.responseTimes = this.responseTimes.slice(-1000);
    }
  }
  
  trackError(): void {
    this.errorCount++;
  }
  
  getStats(): {
    avgResponseTime: number;
    p95ResponseTime: number;
    errorRate: number;
    requestCount: number;
  } {
    const avg = this.responseTimes.reduce((a, b) => a + b, 0) / this.responseTimes.length;
    const sorted = [...this.responseTimes].sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)];
    const errorRate = this.requestCount > 0 ? (this.errorCount / this.requestCount) * 100 : 0;
    
    return {
      avgResponseTime: avg,
      p95ResponseTime: p95,
      errorRate,
      requestCount: this.requestCount
    };
  }
}
```

## Security Configuration

### HTTPS Configuration

#### SSL/TLS Setup
```nginx
# nginx.conf
server {
    listen 443 ssl http2;
    server_name your-domain.com;
    
    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    
    location / {
        proxy_pass http://chatbot:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Rate Limiting

#### API Rate Limiting
```typescript
// src/lib/chatbot/rate-limiter.ts
export class RateLimiter {
  private requests = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxRequests: number;
  
  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }
  
  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const userRequests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the window
    const validRequests = userRequests.filter(time => now - time < this.windowMs);
    
    if (validRequests.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(identifier, validRequests);
    return true;
  }
}
```

## Backup and Recovery

### Data Backup

#### Knowledgebase Backup
```bash
#!/bin/bash
# backup-knowledgebase.sh

BACKUP_DIR="./backups/$(date +%Y-%m-%d)"
mkdir -p "$BACKUP_DIR"

# Backup knowledgebase
cp -r ./knowledgebase "$BACKUP_DIR/"

# Backup configuration
cp .env.local "$BACKUP_DIR/"

# Create archive
tar -czf "$BACKUP_DIR.tar.gz" "$BACKUP_DIR"

# Clean up old backups (keep last 30 days)
find ./backups -type d -mtime +30 -exec rm -rf {} \;

echo "Backup completed: $BACKUP_DIR.tar.gz"
```

#### Database Backup (if using persistent storage)
```bash
#!/bin/bash
# backup-database.sh

# For MongoDB
mongodump --host localhost --out ./backups/$(date +%Y-%m-%d)

# For PostgreSQL
pg_dump -h localhost -U username database_name > ./backups/$(date +%Y-%m-%d)/database.sql

# Compress and clean up
tar -czf ./backups/$(date +%Y-%m-%d).tar.gz ./backups/$(date +%Y-%m-%d)
rm -rf ./backups/$(date +%Y-%m-%d)
```

### Recovery Procedures

#### Knowledgebase Recovery
```bash
#!/bin/bash
# restore-knowledgebase.sh

BACKUP_FILE="$1"
if [ -z "$BACKUP_FILE" ]; then
  echo "Usage: restore-knowledgebase.sh <backup-file>"
  exit 1
fi

# Stop application
npm run stop

# Restore knowledgebase
tar -xzf "$BACKUP_FILE" -C ./
cp -r backups/*/knowledgebase ./knowledgebase

# Restart application
npm run start

echo "Knowledgebase restored from $BACKUP_FILE"
```

## Maintenance Procedures

### Regular Maintenance

#### Content Updates
```bash
#!/bin/bash
# update-content.sh

echo "Updating knowledgebase content..."

# Pull latest content from repository
git pull origin main

# Validate content
npm run validate:content

# Restart application if content changed
if [ $? -eq 0 ]; then
  npm run restart
  echo "Content updated successfully"
else
  echo "Content validation failed"
  exit 1
fi
```

#### Performance Optimization
```bash
#!/bin/bash
# optimize-performance.sh

echo "Running performance optimization..."

# Clear cache
npm run cache:clear

# Optimize images
npm run optimize:images

# Update dependencies
npm update

# Rebuild application
npm run build

# Restart with optimized settings
npm run restart

echo "Performance optimization completed"
```

### Troubleshooting

#### Common Issues

1. **LLM API Timeout**:
   ```bash
   # Check OpenRouter status
   curl -I https://openrouter.ai/api/v1/models
   
   # Verify API key
   echo $OPENROUTER_API_KEY | head -c 10
   ```

2. **High Memory Usage**:
   ```bash
   # Monitor memory usage
   top -p $(pgrep node)
   
   # Clear cache
   npm run cache:clear
   ```

3. **Slow Response Times**:
   ```bash
   # Check cache hit rate
   curl http://localhost:3000/api/metrics
   
   # Monitor LLM API response times
   curl -w "@curl-format.txt" -o /dev/null -s https://openrouter.ai/api/v1/chat/completions
   ```

#### Log Analysis
```bash
# View recent errors
tail -f logs/error.log | grep ERROR

# Analyze response times
grep "response_time" logs/combined.log | tail -100

# Check for memory leaks
grep "memory" logs/combined.log | tail -50
```

## Scaling Considerations

### Horizontal Scaling

#### Load Balancer Configuration
```yaml
# docker-compose.override.yml
version: '3.8'

services:
  load-balancer:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx-loadbalancer.conf:/etc/nginx/nginx.conf
    depends_on:
      - chatbot-1
      - chatbot-2
      - chatbot-3
  
  chatbot-1:
    extends: chatbot
    environment:
      - INSTANCE_ID=1
  
  chatbot-2:
    extends: chatbot
    environment:
      - INSTANCE_ID=2
  
  chatbot-3:
    extends: chatbot
    environment:
      - INSTANCE_ID=3
```

### Vertical Scaling

#### Resource Optimization
```typescript
// src/lib/chatbot/resource-optimizer.ts
export class ResourceOptimizer {
  private memoryThreshold = 500 * 1024 * 1024; // 500MB
  private gcInterval: NodeJS.Timeout;
  
  constructor() {
    this.gcInterval = setInterval(() => this.optimize(), 60000); // Every minute
  }
  
  private optimize(): void {
    const used = process.memoryUsage();
    
    if (used.heapUsed > this.memoryThreshold) {
      if (global.gc) {
        global.gc();
      }
    }
  }
  
  cleanup(): void {
    clearInterval(this.gcInterval);
  }
}
```

This deployment guide provides comprehensive instructions for deploying, monitoring, and maintaining the CyberAware chatbot system in production environments.