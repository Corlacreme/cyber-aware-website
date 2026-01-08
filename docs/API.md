# CyberAware API Documentation

## Overview

The CyberAware API provides endpoints for community news aggregation, user registration, performance monitoring, and cache management. All endpoints follow REST principles and return JSON responses.

## Base URL

```
https://your-domain.com/api
```

## Authentication

Most endpoints are publicly accessible for community use. Future versions will include API key authentication for administrative endpoints.

## Rate Limiting

- **General endpoints**: 100 requests per 15 minutes per IP
- **Administrative endpoints**: 50 requests per 15 minutes per IP
- **Performance endpoints**: 20 requests per 15 minutes per IP

## Response Format

All API responses follow a consistent format:

```json
{
  "success": boolean,
  "data": object | array | null,
  "message": string,
  "timestamp": string,
  "error": {
    "code": string,
    "message": string,
    "details": object
  }
}
```

## Community News API

### GET /community/news

Retrieve aggregated cybersecurity news with filtering and pagination.

#### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `category` | string | No | Filter by news category (security, tech, industry, academic) |
| `source` | string | No | Filter by specific news source ID |
| `limit` | number | No | Number of articles to return (default: 50, max: 100) |
| `offset` | number | No | Pagination offset (default: 0) |
| `searchQuery` | string | No | Full-text search across title, description, content, and source |

#### Response

```json
{
  "success": true,
  "data": {
    "articles": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "content": "string",
        "url": "string",
        "imageUrl": "string",
        "source": "string",
        "category": "string",
        "publishedAt": "2024-01-01T00:00:00.000Z",
        "author": "string",
        "readTime": 5
      }
    ],
    "sources": [
      {
        "id": "string",
        "name": "string",
        "url": "string",
        "category": "string",
        "priority": 1-10,
        "active": true,
        "lastUpdated": "2024-01-01T00:00:00.000Z"
      }
    ],
    "lastUpdated": "2024-01-01T00:00:00.000Z",
    "totalSources": 10,
    "totalArticles": 100,
    "pagination": {
      "total": 100,
      "limit": 50,
      "offset": 0,
      "hasMore": true
    },
    "filters": {
      "category": "security",
      "source": null,
      "searchQuery": null
    }
  },
  "message": "News retrieved successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl "https://your-domain.com/api/community/news?category=security&limit=10"
```

### POST /community/news

Manually refresh news from a specific source.

#### Request Body

```json
{
  "sourceId": "source-identifier"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "articlesCount": 25,
    "articles": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "content": "string",
        "url": "string",
        "imageUrl": "string",
        "source": "string",
        "category": "string",
        "publishedAt": "2024-01-01T00:00:00.000Z",
        "author": "string",
        "readTime": 5
      }
    ]
  },
  "message": "Successfully refreshed source-identifier",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl -X POST "https://your-domain.com/api/community/news" \
  -H "Content-Type: application/json" \
  -d '{"sourceId": "cnn-technology"}'
```

## Community Sources API

### GET /community/sources

Retrieve all configured news sources.

#### Response

```json
{
  "success": true,
  "data": {
    "sources": [
      {
        "id": "string",
        "name": "string",
        "url": "string",
        "category": "security|tech|industry|academic",
        "priority": 1-10,
        "active": true,
        "lastUpdated": "2024-01-01T00:00:00.000Z"
      }
    ],
    "activeSources": [...],
    "total": 10,
    "activeCount": 8
  },
  "message": "Sources retrieved successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl "https://your-domain.com/api/community/sources"
```

### POST /community/sources

Enable or disable a news source.

#### Request Body

```json
{
  "sourceId": "source-identifier",
  "active": true|false
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "source": {
      "id": "string",
      "name": "string",
      "url": "string",
      "category": "string",
      "priority": 1-10,
      "active": true|false,
      "lastUpdated": "2024-01-01T00:00:00.000Z"
    }
  },
  "message": "Source source-name enabled/disabled successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl -X POST "https://your-domain.com/api/community/sources" \
  -H "Content-Type: application/json" \
  -d '{"sourceId": "cnn-technology", "active": false}'
```

## Cache Management API

### POST /community/refresh

Clear cached data for specific sources or all sources.

#### Request Body

```json
{
  "sourceId": "source-identifier"  // Optional: clear specific source cache
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "clearedCount": 1
  },
  "message": "Cache cleared for source: source-identifier",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
# Clear specific source cache
curl -X POST "https://your-domain.com/api/community/refresh" \
  -H "Content-Type: application/json" \
  -d '{"sourceId": "cnn-technology"}'

# Clear all cache
curl -X POST "https://your-domain.com/api/community/refresh"
```

### GET /community/refresh

Get cache statistics and status.

#### Response

```json
{
  "success": true,
  "data": {
    "cacheStats": {
      "size": 150,
      "maxSize": 1000,
      "keys": ["rss_source1", "rss_source2", ...]
    }
  },
  "message": "Cache statistics retrieved successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl "https://your-domain.com/api/community/refresh"
```

## Registration APIs

### POST /register/ai-shield

Submit AI Shield program registration.

#### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "organization": "Example Org",
  "role": "Security Manager",
  "experience": "beginner|intermediate|advanced|expert",
  "interests": ["AI Security", "Threat Detection"],
  "consent": true,
  "newsletter": true
}
```

#### Response

```json
{
  "success": true,
  "data": null,
  "message": "Registration successful",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl -X POST "https://your-domain.com/api/register/ai-shield" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "organization": "Example Org",
    "role": "Security Manager",
    "experience": "intermediate",
    "interests": ["AI Security", "Threat Detection"],
    "consent": true,
    "newsletter": true
  }'
```

### POST /register/contact

Submit contact form submission.

#### Request Body

```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string",
  "consent": true
}
```

#### Response

```json
{
  "success": true,
  "data": null,
  "message": "Contact form submitted successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### POST /register/training

Submit training program registration.

#### Request Body

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "organization": "string",
  "trainingProgram": "string",
  "experienceLevel": "beginner|intermediate|advanced",
  "consent": true
}
```

#### Response

```json
{
  "success": true,
  "data": null,
  "message": "Training registration submitted successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Performance Monitoring API

### GET /performance/metrics

Retrieve current performance metrics.

#### Response

```json
{
  "success": true,
  "data": {
    "metrics": {
      "pageLoadTime": 1250,
      "firstContentfulPaint": 800,
      "largestContentfulPaint": 1100,
      "cumulativeLayoutShift": 0.1,
      "firstInputDelay": 15,
      "domContentLoaded": 900,
      "timeToInteractive": 1400,
      "totalBlockingTime": 50
    },
    "timestamp": "2024-01-01T00:00:00.000Z"
  },
  "message": "Performance metrics retrieved successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl "https://your-domain.com/api/performance/metrics"
```

### GET /performance/benchmark

Run performance benchmarking.

#### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `iterations` | number | No | Number of benchmark iterations (default: 10) |
| `duration` | number | No | Benchmark duration in milliseconds (default: 30000) |

#### Response

```json
{
  "success": true,
  "data": {
    "benchmark": {
      "iterations": 10,
      "duration": 30000,
      "results": {
        "averageLoadTime": 1200,
        "minLoadTime": 950,
        "maxLoadTime": 1500,
        "medianLoadTime": 1180,
        "p95LoadTime": 1400,
        "p99LoadTime": 1480
      },
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  },
  "message": "Benchmark completed successfully",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Example

```bash
curl "https://your-domain.com/api/performance/benchmark?iterations=20&duration=60000"
```

## Security APIs

### POST /security/comprehensive-breach-check

Check for data breaches across multiple sources.

#### Request Body

```json
{
  "email": "user@example.com"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "email": "user@example.com",
    "breaches": [
      {
        "name": "Example Breach",
        "domain": "example.com",
        "breachDate": "2024-01-01",
        "addedDate": "2024-01-02T10:00:00Z",
        "pwnCount": 1000,
        "description": "Description of the breach",
        "dataClasses": ["email", "password", "name"],
        "isSensitive": false,
        "isRetired": false,
        "isSpamList": false
      }
    ],
    "totalBreaches": 1,
    "hasBreaches": true
  },
  "message": "Breach check completed",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### POST /security/fraud-score

Get fraud score for an email address.

#### Request Body

```json
{
  "email": "user@example.com"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "email": "user@example.com",
    "fraudScore": 0.25,
    "riskLevel": "low|medium|high|critical",
    "details": {
      "isDisposable": false,
      "isFree": false,
      "domainExists": true,
      "domainReputation": "good",
      "recentActivity": "low"
    }
  },
  "message": "Fraud score calculated",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### POST /security/social-platforms-scan

Scan social media platforms for potential security issues.

#### Request Body

```json
{
  "username": "username_to_scan",
  "platforms": ["twitter", "linkedin", "github"]
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "username": "username_to_scan",
    "platforms": [
      {
        "name": "twitter",
        "found": true,
        "profileUrl": "https://twitter.com/username",
        "issues": [
          {
            "type": "exposed_information",
            "description": "Email address found in bio",
            "severity": "medium"
          }
        ]
      }
    ],
    "totalIssues": 1,
    "riskLevel": "medium"
  },
  "message": "Social media scan completed",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Error Handling

### Error Response Format

```json
{
  "success": false,
  "data": null,
  "message": "Error message",
  "error": {
    "code": "ERROR_CODE",
    "message": "Detailed error message",
    "details": {
      "field": "Additional error details"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Common Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `NOT_FOUND` | 404 | Resource not found |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |
| `SERVICE_UNAVAILABLE` | 503 | Service temporarily unavailable |

## CORS Configuration

All API endpoints support CORS with the following configuration:

- **Allowed Origins**: All origins (for community access)
- **Allowed Methods**: GET, POST, PUT, DELETE, OPTIONS
- **Allowed Headers**: Content-Type, Authorization, X-Requested-With
- **Credentials**: Not included

## SDK Integration

### JavaScript/TypeScript Example

```typescript
class CyberAwareAPI {
  private baseURL: string;
  private apiKey?: string;

  constructor(baseURL: string, apiKey?: string) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers = {
      'Content-Type': 'application/json',
      ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` }),
      ...options.headers
    };

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  async getNews(params?: {
    category?: string;
    source?: string;
    limit?: number;
    offset?: number;
    searchQuery?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }

    return this.request(`/community/news?${searchParams.toString()}`);
  }

  async refreshSource(sourceId: string) {
    return this.request(`/community/news`, {
      method: 'POST',
      body: JSON.stringify({ sourceId })
    });
  }
}

// Usage
const api = new CyberAwareAPI('https://your-domain.com/api');
const news = await api.getNews({ category: 'security', limit: 10 });
```

### Python Example

```python
import requests
from typing import Dict, List, Optional

class CyberAwareAPI:
    def __init__(self, base_url: str, api_key: Optional[str] = None):
        self.base_url = base_url
        self.headers = {'Content-Type': 'application/json'}
        if api_key:
            self.headers['Authorization'] = f'Bearer {api_key}'

    def get_news(self, category: Optional[str] = None, source: Optional[str] = None,
                 limit: int = 50, offset: int = 0, search_query: Optional[str] = None) -> Dict:
        params = {}
        if category: params['category'] = category
        if source: params['source'] = source
        if limit: params['limit'] = limit
        if offset: params['offset'] = offset
        if search_query: params['searchQuery'] = search_query

        response = requests.get(f'{self.base_url}/community/news', params=params, headers=self.headers)
        response.raise_for_status()
        return response.json()

    def refresh_source(self, source_id: str) -> Dict:
        response = requests.post(f'{self.base_url}/community/news', 
                               json={'sourceId': source_id}, headers=self.headers)
        response.raise_for_status()
        return response.json()

# Usage
api = CyberAwareAPI('https://your-domain.com/api')
news = api.get_news(category='security', limit=10)
```

## Webhooks

### Event Webhooks

The API supports webhooks for real-time notifications:

#### Supported Events

- `news.updated`: Triggered when news sources are updated
- `cache.cleared`: Triggered when cache is cleared
- `registration.submitted`: Triggered when new registrations are submitted

#### Webhook Configuration

```json
{
  "webhookUrl": "https://your-webhook-endpoint.com/webhook",
  "events": ["news.updated", "cache.cleared"],
  "secret": "your-webhook-secret"
}
```

#### Webhook Payload

```json
{
  "event": "news.updated",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "data": {
    "sourceId": "source-identifier",
    "articlesCount": 25,
    "lastUpdated": "2024-01-01T00:00:00.000Z"
  },
  "signature": "sha256=your-signature-here"
}
```

## Monitoring & Analytics

### Health Check

```bash
curl "https://your-domain.com/api/health"
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "uptime": 86400
}
```

### Metrics Endpoint

```bash
curl "https://your-domain.com/api/metrics"
```

Returns Prometheus-compatible metrics for monitoring.

## Versioning

The API follows semantic versioning. Current version: `v1`

- **Breaking changes**: Will increment major version (v2, v3, etc.)
- **New features**: Will increment minor version (v1.1, v1.2, etc.)
- **Bug fixes**: Will increment patch version (v1.0.1, v1.0.2, etc.)

## Support

For API support and questions:
- **Documentation**: [https://your-domain.com/docs/api](https://your-domain.com/docs/api)
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Contact**: api-support@your-domain.com