// src/components/community/SocialMediaFeed.tsx

import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { communitySocialPosts } from '@/src/lib/data/community-social';

interface SocialMediaPost {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
  engagement?: {
    likes?: number;
    shares?: number;
    comments?: number;
  };
}

export function SocialMediaFeed() {
  return (
    <Card className="border-0 shadow-none">
      <CardContent className="p-0">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-lg font-semibold">Community Updates</h3>
          <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
        </div>
        
        <div className="space-y-4">
          {communitySocialPosts.map((post, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-4 hover:bg-muted/75 transition-colors">
              <div className="flex items-start gap-3">
                <span className={`text-2xl ${post.color}`}>{post.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <span className="font-medium">{post.platform}</span>
                    <span>•</span>
                    <span>{post.timeAgo}</span>
                  </div>
                  <p className="text-sm text-foreground">{post.content}</p>
                  
                  {/* Engagement Metrics */}
                  {post.engagement && (
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-3">
                      {post.engagement.likes && (
                        <span className="flex items-center gap-1">
                          <span className="text-red-500">❤️</span>
                          {post.engagement.likes}
                        </span>
                      )}
                      {post.engagement.shares && (
                        <span className="flex items-center gap-1">
                          <span className="text-blue-500">📤</span>
                          {post.engagement.shares}
                        </span>
                      )}
                      {post.engagement.comments && (
                        <span className="flex items-center gap-1">
                          <span className="text-green-500">💬</span>
                          {post.engagement.comments}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg">
          <h4 className="font-semibold mb-2">Stay Connected</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Follow us on social media for real-time updates, community events, and cybersecurity tips.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              🐦 Twitter
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              💼 LinkedIn
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              📸 Instagram
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              👍 Facebook
            </Badge>
          </div>
        </div>

        {/* Future Integration Note */}
        <div className="mt-4 text-center text-xs text-muted-foreground">
          <p>💡 This section will be automatically populated with real social media content in the future</p>
        </div>
      </CardContent>
    </Card>
  );
}