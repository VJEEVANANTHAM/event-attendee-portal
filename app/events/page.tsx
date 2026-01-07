import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AddEventDialog } from "@/components/add-event-dialog"
import { DeleteEventButton } from "@/components/delete-event-button"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

async function getEvents() {
  const events = await sql`SELECT * FROM events ORDER BY date ASC`
  return events
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Events</h1>
            <p className="text-muted-foreground mt-1">Manage all your events</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline">Home</Button>
            </Link>
            <AddEventDialog />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <CardTitle>{event.name}</CardTitle>
                <CardDescription>
                  {new Date(event.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <span className="font-medium">Location:</span> {event.location}
                </div>
                {event.description && <p className="text-sm text-muted-foreground">{event.description}</p>}
                <div className="pt-2">
                  <DeleteEventButton eventId={event.id} eventName={event.name} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {events.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No events yet. Add your first event!</p>
          </div>
        )}
      </div>
    </main>
  )
}
