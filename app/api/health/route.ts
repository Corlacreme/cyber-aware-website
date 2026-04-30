import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { phishingScenarios } from '@/src/lib/phishing-scenarios';
import { malwareTypes, malwareScenarios, malwareQuestions } from '@/src/lib/data/malwareIdentification.data';
import { passwordSecurityQuestions, passwordScenarios } from '@/src/lib/data/passwordSecurity.data';
import { communityResources } from '@/src/lib/data/community-resources';
import { safeBrowsingConcepts, safeBrowsingScenarios, safeBrowsingQuestions } from '@/src/lib/data/safeBrowsing.data';

/**
 * Diagnostic health check endpoint to verify connectivity to all 
 * external intelligence and data providers.
 */
async function checkEndpoint(url: string, name: string, options: RequestInit = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout for diagnostics

    const start = Date.now();
    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
            headers: {
                'User-Agent': 'CyberAware-HealthCheck/1.0',
                ...options.headers,
            },
            next: { revalidate: 0 } // Bypass Next.js cache for health checks
        }).finally(() => clearTimeout(timeoutId));

        const duration = Date.now() - start;
        return {
            name,
            status: response.ok ? 'ok' : 'error',
            statusCode: response.status,
            latency: `${duration}ms`,
            message: response.ok ? 'Connected' : `Failed: ${response.statusText} (${response.status})`
        };
    } catch (error) {
        return {
            name,
            status: 'error',
            latency: `${Date.now() - start}ms`,
            message: error instanceof Error ?
                (error.name === 'AbortError' ? 'Request Timed Out (Likely Firewall Block)' : error.message) :
                'Connection error'
        };
    }
}

export async function GET() {
    // Await headers once for use in checks (Next.js 15 compatibility)
    const headerList = await headers();
    const host = headerList.get('host');
    const protocol = headerList.get('x-forwarded-proto') || 'http';
    
    // Data Integrity Sanity Checks
    const dataIntegrity = {
        phishingScenariosCount: phishingScenarios.length,
        malwareTypesCount: malwareTypes.length,
        malwareScenariosCount: malwareScenarios.length,
        malwareQuestionsCount: malwareQuestions.length,
        passwordQuestionsCount: passwordSecurityQuestions.length,
        passwordScenariosCount: passwordScenarios.length,
        communityResourcesCount: communityResources.length,
        safeBrowsingConceptsCount: safeBrowsingConcepts.length,
        safeBrowsingScenariosCount: safeBrowsingScenarios.length,
        safeBrowsingQuestionsCount: safeBrowsingQuestions.length,
        isPopulated: phishingScenarios.length > 0 && 
                     malwareTypes.length > 0 && 
                     safeBrowsingConcepts.length > 0
    };

    // Environment variables to check
    const envKeys = [
        'NEWS_API_KEY',
        'NEWSDATA_API_KEY',
        'APPS_SCRIPT_URL',
        'CACHE_SECRET',
        'INTELX_API_KEY',
        'NEXT_PUBLIC_CLARITY_PROJECT_ID',
        'NEXT_PUBLIC_UMAMI_WEBSITE_ID',
        'DOMAIN_SEARCH_KEY',
        'GOOGLE_CALENDAR_ICS_URL',
        'HUNTER_API_KEY',
        'INTELX_BASE_URL',
        'LEAKLOOKUP_API_KEY',
        'OPENAI_API_KEY',
        'OPENAI_MODEL',
        'SOCIAL_SCAN_LLM_ENABLED',
        'NODE_ENV',
        'VERCEL_ENV',
        'VERCEL_REGION'
    ];

    const envStatus = envKeys.map(key => ({
        key,
        present: !!process.env[key]
    }));

    const checks = [
        // NCSC Advisories Connectivity
        checkEndpoint('https://www.ncsc.gov.uk/api/v1/inform/rss', 'NCSC Intelligence'),

        // UK Crime Stats Connectivity
        checkEndpoint('https://data.police.uk/api/crimes-no-location?category=all-crime&force=city-of-london', 'Police.uk Stats'),

        // NewsAPI Key & Connectivity
        process.env.NEWS_API_KEY
            ? checkEndpoint(`https://newsapi.org/v2/top-headlines?country=gb&pageSize=1&apiKey=${process.env.NEWS_API_KEY}`, 'NewsAPI')
            : Promise.resolve({ name: 'NewsAPI', status: 'skipped', message: 'NEWS_API_KEY missing' }),

        // NewsData.io Connectivity
        process.env.NEWSDATA_API_KEY
            ? checkEndpoint(`https://newsdata.io/api/1/news?apikey=${process.env.NEWSDATA_API_KEY}&q=ping`, 'NewsData.io')
            : Promise.resolve({ name: 'NewsData.io', status: 'skipped', message: 'NEWSDATA_API_KEY missing' }),

        // Google Services Connectivity (Calendar Proxy)
        checkEndpoint('https://www.google.com', 'Google Core Services'),

        // Apps Script Connectivity (Form handling)
        process.env.APPS_SCRIPT_URL
            ? checkEndpoint(process.env.APPS_SCRIPT_URL, 'Google Sheets Connector')
            : Promise.resolve({ name: 'Google Sheets', status: 'skipped', message: 'APPS_SCRIPT_URL missing' }),

        // AI Shield / OpenAI Connectivity
        process.env.OPENAI_API_KEY
            ? checkEndpoint('https://api.openai.com/v1/models', 'OpenAI API', {
                headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` }
              })
            : Promise.resolve({ name: 'OpenAI', status: 'skipped', message: 'OPENAI_API_KEY missing' }),

        // Microsoft Clarity Connectivity
        process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
            ? checkEndpoint(`https://www.clarity.ms/tag/${process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID}`, 'MS Clarity Telemetry')
            : Promise.resolve({ name: 'Clarity', status: 'skipped', message: 'CLARITY_ID missing' }),

        // Domain Intelligence Search
        process.env.DOMAIN_SEARCH_KEY
            ? checkEndpoint('https://api.securitytrails.com/v1/ping', 'Domain Intel Search')
            : Promise.resolve({ name: 'Domain Search', status: 'skipped', message: 'DOMAIN_SEARCH_KEY missing' }),

        // IntelX Connectivity (using base URL from env)
        process.env.INTELX_API_KEY && process.env.INTELX_BASE_URL
            ? checkEndpoint(`${process.env.INTELX_BASE_URL}/phonebook/search`, 'IntelX Intel', { method: 'GET' })
            : Promise.resolve({ name: 'IntelX', status: 'skipped', message: 'Config missing' }),
            
        // LeakLookup Connectivity
        process.env.LEAKLOOKUP_API_KEY
            ? checkEndpoint('https://leaklookup.com/api/v1/search', 'LeakLookup API', { method: 'GET' })
            : Promise.resolve({ name: 'LeakLookup', status: 'skipped', message: 'LEAKLOOKUP_API_KEY missing' }),

        // Hunter.io Connectivity
        process.env.HUNTER_API_KEY
            ? checkEndpoint(`https://api.hunter.io/v2/account?api_key=${process.env.HUNTER_API_KEY}`, 'Hunter.io API')
            : Promise.resolve({ name: 'Hunter.io', status: 'skipped', message: 'HUNTER_API_KEY missing' }),

        // Google Calendar ICS Feed
        process.env.GOOGLE_CALENDAR_ICS_URL
            ? checkEndpoint(process.env.GOOGLE_CALENDAR_ICS_URL, 'Google Calendar Feed')
            : Promise.resolve({ name: 'Calendar Feed', status: 'skipped', message: 'ICS URL missing' }),
            
        // Umami Analytics Connectivity
        process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
            ? checkEndpoint('https://cloud.umami.is/api/heartbeat', 'Umami Analytics Cloud')
            : Promise.resolve({ name: 'Umami', status: 'skipped', message: 'UMAMI_ID missing' }),

        // Internal: Robots.txt Check
        checkEndpoint(`${protocol}://${host}/robots.txt`, 'Robots.txt'),

        // Internal: Sitemap Check
        checkEndpoint(`${protocol}://${host}/sitemap.xml`, 'Local Sitemap')
    ];

    const results = await Promise.all(checks);
    
    const isHealthy = results.every(r => r.status === 'ok' || r.status === 'skipped') && dataIntegrity.isPopulated;
    const allEnvPresent = envStatus.every(e => e.present);

    // System Metrics
    const memory = process.memoryUsage();
    const cpu = process.cpuUsage();
    const systemInfo = {
        memory: {
            rss: `${Math.round(memory.rss / 1024 / 1024)}MB`,
            heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)}MB`,
            heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)}MB`,
            external: `${Math.round(memory.external / 1024 / 1024)}MB`,
        },
        cpu: {
            user: `${Math.round(cpu.user / 1000)}ms`,
            system: `${Math.round(cpu.system / 1000)}ms`,
        },
        nodeVersion: process.version,
        platform: process.platform,
        uptime: `${Math.floor(process.uptime())}s`,
        region: process.env.VERCEL_REGION || 'unknown',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };

    return NextResponse.json({
        status: (isHealthy && allEnvPresent) ? 'healthy' : 'degraded',
        timestamp: new Date().toISOString(),
        environment_context: process.env.VERCEL_ENV || 'development',
        system: systemInfo,
        data_integrity: dataIntegrity,
        results,
        environment: envStatus
    }, {
        status: (isHealthy && allEnvPresent) ? 200 : 503
    });
}
