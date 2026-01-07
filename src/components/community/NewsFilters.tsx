// src/components/community/NewsFilters.tsx

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { NewsFilter } from '@/src/lib/interfaces/community';

interface NewsFiltersProps {
  onFilterChange: (filters: NewsFilter) => void;
}

export function NewsFilters({ onFilterChange }: NewsFiltersProps) {
  const [category, setCategory] = useState('');
  const [source, setSource] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const applyFilters = () => {
    onFilterChange({
      category: category === 'all' ? undefined : category || undefined,
      source: source === 'all' ? undefined : source || undefined,
      searchQuery: searchQuery || undefined
    });
  };

  const clearFilters = () => {
    setCategory('');
    setSource('');
    setSearchQuery('');
    onFilterChange({});
  };

  return (
    <div className="bg-card rounded-lg p-4 sm:p-6 border border-border mb-6 sm:mb-8">
      {/* Mobile: Stack vertically */}
      <div className="flex flex-col gap-4">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 text-sm sm:text-base"
              onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
            />
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-2 flex-1">
            {/* Category Filter */}
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-48 text-sm sm:text-base">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="tech">Tech</SelectItem>
                <SelectItem value="industry">Industry</SelectItem>
                <SelectItem value="academic">Academic</SelectItem>
              </SelectContent>
            </Select>

            {/* Source Filter */}
            <Select value={source} onValueChange={setSource}>
              <SelectTrigger className="w-full sm:w-48 text-sm sm:text-base">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="Krebs on Security">Krebs on Security</SelectItem>
                <SelectItem value="The Hacker News">The Hacker News</SelectItem>
                <SelectItem value="Wired Security">Wired Security</SelectItem>
                <SelectItem value="TechCrunch Security">TechCrunch Security</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-2 flex-wrap">
            <Button 
              onClick={applyFilters} 
              className="bg-purple-600 hover:bg-purple-700 text-sm sm:text-base px-3 sm:px-4 py-2"
            >
              Apply Filters
            </Button>
            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="text-sm sm:text-base px-3 sm:px-4 py-2"
            >
              Clear
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}