"use client"

import { Button } from "@/components/ui/button"
import { deleteAttendee } from "@/app/actions/attendees"
import { Trash2 } from "lucide-react"
import { useState } from "react"

export function DeleteAttendeeButton({
  attendeeId,
  attendeeName,
}: {
  attendeeId: number
  attendeeName: string
}) {
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    if (confirm(`Remove attendee "${attendeeName}"?`)) {
      setIsDeleting(true)
      await deleteAttendee(attendeeId)
      setIsDeleting(false)
    }
  }

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isDeleting}>
      <Trash2 className="w-4 h-4 mr-2" />
      {isDeleting ? "Removing..." : "Remove"}
    </Button>
  )
}
