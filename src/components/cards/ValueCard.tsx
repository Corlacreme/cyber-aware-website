import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import type { Feature } from '@/src/types' // reuse Feature type
import { memo } from 'react'

interface ValueCardProps {
  icon: string;
  title: string;
  description: string;
}

const ValueCard = ({ icon, title, description }: ValueCardProps) => (
  <Card className="group hover:shadow-xl transition-all text-center h-full">
    <CardHeader className="pb-4 pt-8">
      <div className="text-5xl mb-6 mx-auto group-hover:scale-110 transition-transform">{icon}</div>
      <CardTitle className="text-xl">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <CardDescription className="text-muted-foreground leading-relaxed">{description}</CardDescription>
    </CardContent>
  </Card>
)

export default memo(ValueCard)