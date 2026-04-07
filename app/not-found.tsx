import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">The page you’re looking for doesn’t exist.</p>
      <Button asChild className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  )
}
