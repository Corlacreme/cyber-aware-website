'use client'

import Link from 'next/link'
import { Button } from '@/src/components/ui/button'

export default function NotFound() {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-4">
          <h2 className="text-2xl font-bold">Page Not Found</h2>
          <p className="text-muted-foreground">Couldn&apos;t find requested resource</p>
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      )
    }