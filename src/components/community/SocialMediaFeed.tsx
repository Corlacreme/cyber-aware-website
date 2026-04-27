import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  XIcon,
  LinkedinIcon,
  FacebookIcon,
  YoutubeIcon,
  TikTokIcon,
  InstagramIcon,
  RedditIcon
} from "./SocialIcons";

export function SocialMediaFeed() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <XIcon className="h-4 w-4 text-foreground" />
            Latest Posts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg text-sm">
            <p className="mb-2">🚨 New phishing campaign detected targeting banking apps. Verify all URLs before clicking! #CyberSecurity #InfoSec</p>
            <span className="text-xs text-muted-foreground">2 hours ago</span>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg text-sm">
            <p className="mb-2">Join our webinar tomorrow on Zero Trust Architecture. Link in bio! 🛡️</p>
            <span className="text-xs text-muted-foreground">5 hours ago</span>
          </div>
          <Button variant="outline" className="w-full text-xs" asChild>
            <Link href="https://x.com/cyberawaregroup" target="_blank">
              Follow on X
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <LinkedinIcon className="h-5 w-5 text-blue-700" />
            Community Updates
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <p className="font-medium">Cyber Awareness Month 2024</p>
            <p className="text-muted-foreground text-xs mt-1">We&apos;re launching a new initiative to help SMEs secure their infrastructure.</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://linkedin.com/company/cyberawaregroup" target="_blank">
              Connect on LinkedIn <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FacebookIcon className="h-5 w-5 text-blue-600" />
            Facebook Group
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <p className="font-medium">CyberAware Family Safety</p>
            <p className="text-muted-foreground text-xs mt-1">Join 5k+ members discussing parental controls and online safety for kids.</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://facebook.com/groups/cyberawaregroup" target="_blank">
              Join Group <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <YoutubeIcon className="h-5 w-5 text-red-600" />
            Latest Videos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <YoutubeIcon className="h-12 w-12 text-red-600 opacity-80" />
            </div>
            <Image 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1470" 
              alt="Latest Video Thumbnail" 
              className="w-full h-full object-cover opacity-50"
              width={320}
              height={180}
            />
          </div>
          <div className="text-sm">
            <p className="font-medium line-clamp-1">How to Enable 2FA on Everything</p>
            <p className="text-xs text-muted-foreground">New tutorial uploaded yesterday</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://youtube.com/@cyberawaregroup" target="_blank">
              Watch on YouTube <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TikTokIcon className="h-5 w-5 text-pink-500" />
            TikTok Shorts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <p className="font-medium">Quick Security Tips</p>
            <p className="text-muted-foreground text-xs mt-1">Watch our 60-second guides on securing your mobile devices.</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://tiktok.com/@cyberawaregroup" target="_blank">
              Follow on TikTok <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <InstagramIcon className="h-5 w-5 text-pink-600" />
            Instagram
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <p className="font-medium">Visual Guides & Infographics</p>
            <p className="text-muted-foreground text-xs mt-1">Daily security checklists and visual tips for your story.</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://instagram.com/cyberawaregroup" target="_blank">
              Follow on Instagram <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <RedditIcon className="h-5 w-5 text-orange-600" />
            Reddit Community
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm">
            <p className="font-medium">r/CyberAware</p>
            <p className="text-muted-foreground text-xs mt-1">Join the discussion on the latest threats and solutions.</p>
          </div>
          <Button variant="ghost" className="w-full text-xs justify-between" asChild>
            <Link href="https://reddit.com/r/cyberawaregroup" target="_blank">
              Join Subreddit <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}