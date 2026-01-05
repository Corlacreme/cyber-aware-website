import { Skeleton } from '@/src/components/ui/skeleton'

export default function Loading() {
      return (
        <div className="min-h-screen p-8 md:p-12 space-y-8">
          <Skeleton className="h-12 w-64 mx-auto" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Skeleton className="h-12 w-48" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-8 w-2/3" />
              <div className="flex gap-4">
                <Skeleton className="h-12 w-40" />
                <Skeleton className="h-12 w-48" />
              </div>
            </div>
            <Skeleton className="h-96 rounded-2xl w-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-xl" />
    
        ))}
      </div>
    </div>
  )
}