import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import type { Resource } from '@/src/types'
import { memo } from 'react'

interface ResourceCardProps {
  title: string;
  description: string;
  icon: string;
  imageSrc: string;
}

const ResourceCard = ({ title, description, icon, imageSrc }: ResourceCardProps) => (
  <Card className="group hover:shadow-xl transition-all overflow-hidden">
    <CardHeader className="pb-4 pt-8 px-6">
      <div className="text-4xl mb-4">{icon}</div>
      <CardTitle className="text-xl leading-tight">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-6 pt-0">
      <CardDescription className="mb-6 text-muted-foreground leading-relaxed">{description}</CardDescription>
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

export default memo(ResourceCard)