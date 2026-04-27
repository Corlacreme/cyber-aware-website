import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar'
import type { Testimonial } from '@/src/types'
import { memo } from 'react'

interface TestimonialCardProps {
  quote: string;
  author: string;
  avatarSrc: string;
}

const TestimonialCard = ({ quote, author, avatarSrc }: TestimonialCardProps) => (
  <Card className="group hover:shadow-xl transition-all">
    <CardContent className="p-8 pt-12 space-y-4">
      <CardDescription className="italic text-muted-foreground leading-relaxed text-lg">&quot;{quote}&quot;</CardDescription>
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={avatarSrc} />
          <AvatarFallback>{author.split(' ')[0][0]}{author.split(' ')[1]?.[0] || ''}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base font-semibold">{author}</CardTitle>
        </div>
      </div>
    </CardContent>
  </Card>
)

export default memo(TestimonialCard)