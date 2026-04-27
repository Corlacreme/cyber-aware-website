// src/components/community/NewsCard.tsx

import { Badge } from '@/src/components/ui/badge';
import { ExternalLink, Clock, Calendar } from 'lucide-react';
import Image from 'next/image';

export interface NewsArticle {
  url: string;
  imageUrl?: string;
  title: string;
  description: string;
  publishedAt: Date | string | number;
  source: string;
  category: string;
  author?: string;
  readTime?: number;
}

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'featured' | 'standard';
}

const formatDate = (date: Date | string | number) => {
  if (!date) {
    return 'Invalid Date';
  }
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(dateObj);
};

const getReadTimeText = (readTime: number) => {
  return readTime === 1 ? '1 min read' : `${readTime} min read`;
};

export function NewsCard({ article, variant = 'standard' }: NewsCardProps) {
  const baseClasses = "bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all hover:shadow-md";
  const variantClasses = variant === 'featured' ? "md:col-span-2" : "";

  // Validate Article URL to prevent broken links
  let isValidUrl = false;
  try {
    if (article.url) {
      const url = new URL(article.url);
      isValidUrl = ['http:', 'https:'].includes(url.protocol);
    }
  } catch {
    isValidUrl = false;
  }

  return (
    <article className={`${baseClasses} ${variantClasses}`}>
      {/* Image */}
      {article.imageUrl && (
        <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 w-full">
          {(() => {
            try {
              // Validate URL format before passing to Next/Image
              const url = new URL(article.imageUrl);
              
              // Check if domain is allowed for Next/Image optimization
              // Add domains configured in next.config.js here
              const optimizedDomains = ['localhost', '127.0.0.1']; 
              
              if (optimizedDomains.includes(url.hostname)) {
                return (
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={variant === 'featured'}
                  />
                );
              }

              // Fallback for external/unconfigured domains (prevents runtime errors)
              return (
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  width={400}
                  height={300}
                  loading="lazy"
                />
              );
            } catch {
              // Fallback for invalid URLs
              return null;
            }
          })()}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-black/70 text-white text-xs sm:text-sm">
            {article.category}
          </Badge>
        </div>
      )}

      {/* Content */}
      <div className="p-4 sm:p-6">
        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 sm:h-4 w-3 sm:w-4" />
            {formatDate(article.publishedAt)}
          </span>
          {article.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 sm:h-4 w-3 sm:w-4" />
              {getReadTimeText(article.readTime)}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className={`text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-3 sm:mb-4 line-clamp-2 ${variant === 'featured' ? 'text-2xl sm:text-3xl md:text-4xl' : ''}`}>
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-4">
          {article.description}
        </p>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs sm:text-sm px-2 py-1">
              {article.source}
            </Badge>
            {article.author && (
              <span className="md:hidden text-xs sm:text-sm text-muted-foreground">
                by {article.author}
              </span>
            )}
          </div>
          
          {isValidUrl ? (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium transition-colors h-9 px-2 sm:px-3 py-1 text-purple-600 hover:bg-accent hover:text-purple-700"
            >
              Read Article
              <ExternalLink className="h-3 sm:h-4 w-3 sm:w-4 ml-1 sm:ml-2" />
            </a>
          ) : (
            <span className="text-xs text-muted-foreground italic px-3 py-1">Link unavailable</span>
          )}
        </div>
      </div>
    </article>
  );
}