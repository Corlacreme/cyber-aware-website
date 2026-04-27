import { Article, Pagination } from "@/src/lib/interfaces/community";
import { Card, CardContent, CardFooter, CardHeader } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Calendar, User, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface NewsFeedProps {
  articles: Article[];
  pagination: Pagination;
  onRefresh: () => void;
}

export function NewsFeed({ articles, onRefresh }: NewsFeedProps) {
  if (!articles?.length) {
    return (
      <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed">
        <p className="text-muted-foreground">No news articles found matching your criteria.</p>
        <Button variant="link" onClick={onRefresh} className="mt-2">
          Refresh Feed
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Card key={article.id} className="flex flex-col h-full overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48 w-full bg-muted">
              {(article.imageUrl && (article.imageUrl.startsWith('http') || article.imageUrl.startsWith('https'))) ? (
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  width={400}
                  height={300}
                  loading="lazy"
                />
              ) : (
                <Image
                  src={article.imageUrl || "/images/placeholders/news-placeholder.jpg"}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              )}
              <div className="absolute top-2 right-2">
                <Badge variant={article.type === 'blog' ? 'secondary' : 'default'} className="shadow-sm">
                  {article.type === 'blog' ? 'Blog' : 'News'}
                </Badge>
              </div>
            </div>
            
            <CardHeader className="p-4 pb-2 space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium text-primary truncate max-w-[120px]">
                  {article.source.name}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {new Date(article.publishedAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-lg leading-tight line-clamp-2 hover:text-primary transition-colors">
                <Link href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.title}
                </Link>
              </h3>
            </CardHeader>

            <CardContent className="p-4 pt-0 flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {article.description}
              </p>
            </CardContent>

            <CardFooter className="p-4 pt-0 mt-auto border-t bg-muted/10 flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-2 pt-3">
                {article.author && (
                  <>
                    <User className="h-3 w-3" />
                    <span className="truncate max-w-[100px]">{article.author}</span>
                  </>
                )}
              </div>
              <Button variant="ghost" size="sm" className="h-8 gap-1 mt-2" asChild>
                <Link href={article.url} target="_blank" rel="noopener noreferrer">
                  Read More <ExternalLink className="h-3 w-3" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}