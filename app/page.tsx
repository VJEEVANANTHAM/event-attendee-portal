import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h1 className="text-4xl font-bold text-foreground">Event Management Portal</h1>
          <p className="text-lg text-muted-foreground">Manage your events and track attendees in one place</p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/events">
              <Button size="lg" className="min-w-32">
                View Events
              </Button>
            </Link>
            <Link href="/attendees">
              <Button size="lg" variant="outline" className="min-w-32 bg-transparent">
                View Attendees
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
