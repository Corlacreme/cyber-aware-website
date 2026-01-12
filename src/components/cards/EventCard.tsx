import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'
import type { Event } from '@/src/types'
import { memo } from 'react'

interface EventCardProps {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  imageSrc: string;
}

const EventCard = ({ title, description, date, time, location, imageSrc }: EventCardProps) => (
  <Card className="group hover:shadow-xl transition-all overflow-hidden">
    <CardHeader className="pb-4 pt-8 px-6">
      <CardTitle className="text-xl leading-tight">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-6 pt-0 space-y-4">
      <CardDescription className="text-muted-foreground leading-relaxed">{description}</CardDescription>
      <div className="space-y-1 text-sm">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">📅 {date}</Badge>
          <Badge variant="outline">{time}</Badge>
        </div>
        <p className="text-muted-foreground flex items-center gap-1">
          📍 {location}
        </p>
      </div>
      <Image 
        src={imageSrc}
        alt={title}
        width={400}
        height={250}
        className="w-full h-48 object-cover rounded-lg shadow-md"
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
      />
    </CardContent>
  </Card>
)

export default memo(EventCard)