import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/rent-a-studio"

export const metadata = {
  title: "Rhythm Studio Rental in Baner, Pune | Hire AC Dance & Yoga Space",
  description:
    "Hire Rhythm Studio at The Life Sports—1,000 sq. ft. air-conditioned, pillar-less space for dance, yoga, Zumba, theatre rehearsals, workshops and shoots in Baner–Someshwarwadi.",
  alternates: { canonical: PATH },
}

const FAQS = [
  {
    question: "What can I use Rhythm Studio for?",
    answer:
      "Dance rehearsals, yoga and Zumba classes, theatre and music practice, corporate workshops, content shoots and private training sessions—subject to campus rules and slot availability.",
  },
  {
    question: "What is included in the rental?",
    answer:
      "Air-conditioned hall, cushioned flooring, wall mirrors, professional sound, LED lighting, ventilation and ground-floor access with on-site parking at The Life Sports, Baner.",
  },
  {
    question: "How are hourly and monthly plans priced?",
    answer:
      "Tariffs depend on activity, group size and time slot. Message us with your dates and we will share current hourly, half-day and recurring monthly options—no obligation to book.",
  },
  {
    question: "Can enrolled dance students and external hirers use the same space?",
    answer:
      "Yes. Fixed Shiamak, Kilbil and Enjoy Ball batches run on a class timetable; remaining slots are opened for Rhythm Studio hire. We coordinate schedules so hires do not clash with student batches.",
  },
]

export default function RentAStudioLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    sportsActivityLocationJsonLd(
      "Rhythm Studio Rental at The Life Sports",
      "Hourly and monthly hire of a 1,000 sq. ft. air-conditioned studio in Baner–Someshwarwadi, Pune.",
      PATH
    ),
    faqPageJsonLd(FAQS),
  ]
  return (
    <div className="min-h-screen">
      <JsonLd data={schema} />
      {children}
    </div>
  )
}