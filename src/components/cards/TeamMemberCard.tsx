import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/src/components/ui/avatar'
import { memo } from 'react'

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  linkedin: string;
}

const TeamMemberCard = ({ name, role, bio, imageSrc, linkedin }: TeamMemberCardProps) => (
  <Card className="group hover:shadow-xl transition-all text-center">
    <CardHeader className="relative pb-0 pt-12">
      <div className="mx-auto h-32 w-32">
        <Avatar className="h-full w-full border-4 border-background shadow-2xl">
          <AvatarImage src={imageSrc} loading="lazy" />
          <AvatarFallback className="text-2xl font-bold">{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
      </div>
    </CardHeader>
    <CardContent className="p-6 space-y-2">
      <CardTitle>{name}</CardTitle>
      <CardDescription className="font-medium text-primary">{role}</CardDescription>
      <CardDescription className="text-muted-foreground">{bio}</CardDescription>
      <Button asChild variant="outline" size="sm" className="mt-4 w-full group-hover:translate-y-1 transition-all">
        <Link href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </Link>
      </Button>
    </CardContent>
  </Card>
)

export default memo(TeamMemberCard)