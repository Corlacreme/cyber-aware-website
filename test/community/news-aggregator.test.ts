// test/community/news-aggregator.test.ts

import { NewsAggregatorService } from '@/src/lib/services/news-aggregator';
import { newsSources } from '@/src/lib/data/news-sources';

describe('NewsAggregatorService', () => {
  let aggregator: NewsAggregatorService;

  beforeEach(() => {
    aggregator = new NewsAggregatorService();
  });

  describe('aggregateNews', () => {
    it('should return aggregated news successfully', async () => {
      const result = await aggregator.aggregateNews();
      
      expect(result).toBeDefined();
      expect(result.articles).toBeDefined();
      expect(result.sources).toBeDefined();
      expect(result.lastUpdated).toBeInstanceOf(Date);
      expect(result.totalSources).toBeGreaterThan(0);
    });

    it('should handle empty sources array', async () => {
      const result = await aggregator.aggregateNews([]);
      
      expect(result.articles).toHaveLength(0);
      expect(result.sources).toHaveLength(0);
    });

    it('should filter by category', async () => {
      const result = await aggregator.getNewsByCategory('security');
      
      expect(result).toBeDefined();
      expect(result.articles).toBeDefined();
      expect(result.sources).toBeDefined();
    });

    it('should get news by specific source', async () => {
      const sourceId = 'krebs-on-security';
      const result = await aggregator.getNewsBySource(sourceId);
      
      expect(result).toBeDefined();
      expect(result.articles).toBeDefined();
      expect(result.sources).toHaveLength(1);
      expect(result.sources[0].id).toBe(sourceId);
    });
  });

  describe('refreshSource', () => {
    it('should refresh a specific source', async () => {
      const sourceId = 'krebs-on-security';
      const articles = await aggregator.refreshSource(sourceId);
      
      expect(articles).toBeDefined();
      expect(Array.isArray(articles)).toBe(true);
    });

    it('should throw error for invalid source ID', async () => {
      await expect(aggregator.refreshSource('invalid-id'))
        .rejects
        .toThrow('Source with ID invalid-id not found');
    });
  });
});