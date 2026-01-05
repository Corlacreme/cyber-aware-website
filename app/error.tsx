'use client'

import Link from 'next/link'
import { Button } from '@/src/components/ui/button'

export default function Error({
      error,
      reset,
    
}: {
      error: Error & { digest?: string }
      reset: () => void
}) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-4">
          <h2 className="text-2xl font-bold">Something went wrong!</h2>
          <p className="text-muted-foreground max-w-md text-center">{error.message}</p>
          <div className="flex gap-4">
            <Button onClick={reset}>Try again</Button>
            <Button variant="outline" asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </div>
      )
    }