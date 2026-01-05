import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import type { SocialMediaPost } from '@/src/types'
import { memo } from 'react'

interface SocialMediaPostCardProps {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
}

const SocialMediaPostCard = ({ platform, icon, color, content, timeAgo }: SocialMediaPostCardProps) => (
  <Card className={`border-l-4 ${color.replace('text-', 'border-')} shadow-md hover:shadow-lg transition-all`}>
    <CardHeader className="pb-2">
      <div className="flex items-center gap-2">
        <div className={`text-2xl ${color}`}>{icon}</div>
        <CardTitle className="text-lg">{platform}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <CardDescription className="text-lg leading-relaxed mb-4">{content}</CardDescription>
      <p className="text-xs text-muted-foreground">{timeAgo}</p>
    </CardContent>
  </Card>
)

export default memo(SocialMediaPostCard)