"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { sendEmail } from "@/lib/emailService"
import { WHATSAPP_NUMBER } from "@/lib/site"

export function RhythmStudioEnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    activity: "",
    message: "",
  })

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
    }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFeedback("")

    const body = [
      "Rhythm Studio rental enquiry",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Planned activity: ${form.activity}`,
      form.message ? `Details: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n")

    try {
      await sendEmail({
        name: form.name,
        email: form.email,
        mobile: form.phone,
        message: body,
        subject: "Rhythm Studio rental enquiry",
      })
    } catch {
      /* WhatsApp is primary */
    }

    const waText = encodeURIComponent(body)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, "_blank", "noopener,noreferrer")

    setFeedback("Thank you — WhatsApp opened with your enquiry. Our team will confirm slots and tariffs.")
    setForm({ name: "", email: "", phone: "", activity: "", message: "" })
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
      <div>
        <Label htmlFor="rs-name">Full name</Label>
        <Input id="rs-name" required value={form.name} onChange={update("name")} />
      </div>
      <div>
        <Label htmlFor="rs-email">Email</Label>
        <Input id="rs-email" type="email" value={form.email} onChange={update("email")} />
      </div>
      <div>
        <Label htmlFor="rs-phone">Phone / WhatsApp</Label>
        <Input id="rs-phone" required value={form.phone} onChange={update("phone")} />
      </div>
      <div>
        <Label htmlFor="rs-activity">Activity (yoga, Zumba, rehearsal, workshop…)</Label>
        <Input id="rs-activity" required value={form.activity} onChange={update("activity")} />
      </div>
      <div>
        <Label htmlFor="rs-message">Preferred dates, group size &amp; duration</Label>
        <Textarea id="rs-message" rows={4} value={form.message} onChange={update("message")} />
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-[#f39318] to-[#FF5500]"
      >
        {isSubmitting ? "Sending…" : "Submit & Open WhatsApp"}
      </Button>
      {feedback ? <p className="text-sm text-green-700 text-center">{feedback}</p> : null}
    </form>
  )
}