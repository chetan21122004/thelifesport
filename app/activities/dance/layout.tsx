import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/activities/dance"

export const metadata = {
  title:
    "Dance & Kids' Music Classes in Baner-Pashan, Pune | Shiamak Davar & Rhythm Studio",
  description:
    "Shiamak Davar dance classes, Kilbil Music and Enjoy Ball motor-skill programs for kids at The Life Sports' 1,000 sq. ft. air-conditioned, pillar-less Rhythm Studio in Baner–Someshwarwadi.",
  alternates: { canonical: PATH },
}

const FAQS = [
  {
    question: "Which dance and movement programs run at The Life Sports?",
    answer:
      "We host Shiamak Davar Institute for Performing Arts dance batches, Kilbil Music classes, and Enjoy Ball toddler and kids motor-skill sessions inside Rhythm Studio on our Baner campus.",
  },
  {
    question: "What age groups can enrol?",
    answer:
      "Programs cater to toddlers through teens and adults depending on the batch. Message us with your child's age and interests and we will confirm current availability.",
  },
  {
    question: "How do I check timings and fees?",
    answer:
      "Batch schedules change by term. WhatsApp us or call the desk and we will share the latest timetable, fee structure and trial options for your preferred program.",
  },
]

export default function DanceLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    sportsActivityLocationJsonLd(
      "Dance, Music & Movement at Rhythm Studio",
      "Dance, music and Enjoy Ball classes in a 1,000 sq. ft. air-conditioned studio in Baner–Someshwarwadi, Pune.",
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