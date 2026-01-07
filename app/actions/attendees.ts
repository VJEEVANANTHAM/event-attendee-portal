"use server"

import { neon } from "@neondatabase/serverless"
import { revalidatePath } from "next/cache"

const sql = neon(process.env.DATABASE_URL!)

export async function addAttendee(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const eventId = formData.get("event_id") as string

  await sql`
    INSERT INTO attendees (name, email, event_id)
    VALUES (${name}, ${email}, ${eventId})
  `

  revalidatePath("/attendees")
}

export async function deleteAttendee(attendeeId: number) {
  await sql`DELETE FROM attendees WHERE id = ${attendeeId}`
  revalidatePath("/attendees")
}
