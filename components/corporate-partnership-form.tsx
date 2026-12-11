"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { sendEmail } from "@/lib/emailService"
import { WHATSAPP_NUMBER } from "@/lib/site"

const ROLES = ["HR", "Admin", "Employee", "Leadership"] as const

export function CorporatePartnershipForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [form, setForm] = useState({
    name: "",
    workEmail: "",
    phone: "",
    company: "",
    employeeCount: "",
    role: "",
  })

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.role) {
      setFeedback("Please select your role.")
      return
    }
    setIsSubmitting(true)
    setFeedback("")

    const body = [
      `Corporate Wellness Partnership Request`,
      `Full Name: ${form.name}`,
      `Work Email: ${form.workEmail}`,
      `Phone: ${form.phone}`,
      `Company: ${form.company}`,
      `Approx. Employee Count: ${form.employeeCount}`,
      `Role: ${form.role}`,
    ].join("\n")

    try {
      await sendEmail({
        name: form.name,
        email: form.workEmail,
        mobile: form.phone,
        message: body,
        subject: "Corporate Wellness Partnership",
      })
    } catch {
      /* WhatsApp is primary */
    }

    const waText = encodeURIComponent(
      `Corporate Wellness Partnership Request\n\nFull Name: ${form.name}\nWork Email: ${form.workEmail}\nPhone: ${form.phone}\nCompany: ${form.company}\nEmployee Count: ${form.employeeCount}\nRole: ${form.role}`
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, "_blank", "noopener,noreferrer")

    setFeedback("Thank you — we'll contact you shortly. WhatsApp opened with your details.")
    setForm({
      name: "",
      workEmail: "",
      phone: "",
      company: "",
      employeeCount: "",
      role: "",
    })
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl mx-auto text-left">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cw-name">Full Name</Label>
          <Input
            id="cw-name"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cw-email">Work Email</Label>
          <Input
            id="cw-email"
            type="email"
            required
            value={form.workEmail}
            onChange={update("workEmail")}
            placeholder="name@company.com"
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cw-phone">Phone Number</Label>
          <Input
            id="cw-phone"
            type="tel"
            required
            value={form.phone}
            onChange={update("phone")}
            placeholder="+91"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cw-company">Company Name</Label>
          <Input
            id="cw-company"
            required
            value={form.company}
            onChange={update("company")}
            placeholder="Company Pvt. Ltd."
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cw-count">Approximate Employee Count</Label>
          <Input
            id="cw-count"
            required
            value={form.employeeCount}
            onChange={update("employeeCount")}
            placeholder="e.g. 150"
          />
        </div>
        <div className="space-y-2">
          <Label>Role</Label>
          <Select
            value={form.role}
            onValueChange={(v) => setForm((prev) => ({ ...prev, role: v }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-[#f39318] to-[#FF5500] hover:opacity-90 text-lg py-6"
      >
        Request Corporate Partnership
      </Button>
      {feedback && <p className="text-sm text-center text-gray-600">{feedback}</p>}
    </form>
  )
}