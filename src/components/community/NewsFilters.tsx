import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { Search } from "lucide-react";
import { NewsFilter } from "@/src/lib/interfaces/community";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

interface NewsFiltersProps {
  onFilterChange: (filters: NewsFilter) => void;
  categories: string[];
  filters: NewsFilter;
}

export function NewsFilters({ onFilterChange, categories, filters }: NewsFiltersProps) {
  const [search, setSearch] = useState(filters.searchQuery || "");

  const handleSearch = () => {
    onFilterChange({ searchQuery: search });
  };

  const handleCategoryChange = (value: string) => {
    onFilterChange({ category: value === "all" ? undefined : value });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center bg-card p-4 rounded-lg border shadow-sm">
      <div className="relative flex-1 w-full">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search news & articles..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
        {categories.length > 1 && (
          <Select onValueChange={handleCategoryChange} value={filters.category || "all"}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Button onClick={handleSearch} size="icon" variant="secondary">
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}