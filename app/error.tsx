'use client'

import { Button } from '@/components/ui/button'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <h2 className="text-3xl font-semibold">Something went wrong.</h2>
      <p className="text-muted-foreground">Please try again or return to the homepage.</p>
      <Button onClick={() => reset()} className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105">
        Try again
      </Button>
    </div>
  )
}
