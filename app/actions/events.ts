"use server"

import { neon } from "@neondatabase/serverless"
import { revalidatePath } from "next/cache"

const sql = neon(process.env.DATABASE_URL!)

export async function addEvent(formData: FormData) {
  const name = formData.get("name") as string
  const date = formData.get("date") as string
  const location = formData.get("location") as string
  const description = formData.get("description") as string

  await sql`
    INSERT INTO events (name, date, location, description)
    VALUES (${name}, ${date}, ${location}, ${description})
  `

  revalidatePath("/events")
}

export async function deleteEvent(eventId: number) {
  await sql`DELETE FROM events WHERE id = ${eventId}`
  revalidatePath("/events")
  revalidatePath("/attendees")
}
