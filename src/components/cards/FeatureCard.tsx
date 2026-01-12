import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import type { Feature } from '@/src/types'
import { memo } from 'react'

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  imageSrc: string;
}

const FeatureCard = ({ title, description, icon, imageSrc }: FeatureCardProps) => (
  <Card className="h-full group hover:shadow-xl transition-all overflow-hidden border-0 bg-card hover:bg-card/50">
    <CardHeader className="pb-4 pt-8 px-6">
      <div className="text-4xl mb-4 text-primary group-hover:scale-110 transition-transform">{icon}</div>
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

export default memo(FeatureCard)