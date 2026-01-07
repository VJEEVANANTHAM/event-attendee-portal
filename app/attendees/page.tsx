import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AddAttendeeDialog } from "@/components/add-attendee-dialog"
import { DeleteAttendeeButton } from "@/components/delete-attendee-button"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

async function getAttendeesWithEvents() {
  const attendees = await sql`
    SELECT 
      attendees.id,
      attendees.name,
      attendees.email,
      attendees.event_id,
      events.name as event_name
    FROM attendees
    LEFT JOIN events ON attendees.event_id = events.id
    ORDER BY attendees.created_at DESC
  `
  return attendees
}

async function getEvents() {
  const events = await sql`SELECT id, name FROM events ORDER BY name ASC`
  return events
}

export default async function AttendeesPage() {
  const attendees = await getAttendeesWithEvents()
  const events = await getEvents()

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendees</h1>
            <p className="text-muted-foreground mt-1">Manage event attendees</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline">Home</Button>
            </Link>
            <AddAttendeeDialog events={events} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {attendees.map((attendee) => (
            <Card key={attendee.id}>
              <CardHeader>
                <CardTitle>{attendee.name}</CardTitle>
                <CardDescription>{attendee.email}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <span className="font-medium">Event:</span> {attendee.event_name}
                </div>
                <div className="pt-2">
                  <DeleteAttendeeButton attendeeId={attendee.id} attendeeName={attendee.name} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {attendees.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No attendees yet. Add your first attendee!</p>
          </div>
        )}
      </div>
    </main>
  )
}
