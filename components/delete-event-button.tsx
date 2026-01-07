"use client"

import { Button } from "@/components/ui/button"
import { deleteEvent } from "@/app/actions/events"
import { Trash2 } from "lucide-react"
import { useState } from "react"

export function DeleteEventButton({ eventId, eventName }: { eventId: number; eventName: string }) {
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    if (confirm(`Delete event "${eventName}"? This will also remove all attendees.`)) {
      setIsDeleting(true)
      await deleteEvent(eventId)
      setIsDeleting(false)
    }
  }

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isDeleting}>
      <Trash2 className="w-4 h-4 mr-2" />
      {isDeleting ? "Deleting..." : "Delete"}
    </Button>
  )
}
