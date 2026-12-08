import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/activities/padel"

export const metadata = {
  title: "Padel Court in Baner, Pune | International Turf | The Life Sports",
  description:
    "Play on Pune's premier international-grade Padel court at The Life Sports, Baner–Someshwarwadi. Shock-absorbing turf, tempered glass & easy online booking.",
  alternates: {
    canonical: PATH,
  },
}

const PADEL_FAQS = [
  {
    question: "Where is The Life Sports Padel Court located?",
    answer:
      "We are conveniently located in Baner–Someshwarwadi, Pune, with quick 5-to-10-minute access from Pashan, Sus Road, Balewadi, and Aundh. Ample two-wheeler and four-wheeler parking is available on-site.",
  },
  {
    question: "Do I need to bring my own Padel racket and balls?",
    answer:
      "No. High-grade rental Padel rackets and fresh pressurized Padel ball tubes are available at The Life Sports reception desk for every slot.",
  },
  {
    question: "Can beginners book a Padel court without prior experience?",
    answer:
      "Absolutely. Padel has a much gentler learning curve than tennis or squash. Most beginners sustain long, exciting rallies within their first 10 minutes on court.",
  },
  {
    question: "Do you host corporate Padel tournaments and group bookings?",
    answer:
      "Yes. We organize custom corporate sports evenings, team-building tournaments, and multi-court combos (Padel, BWF Badminton, Cricket Nets, and Table Tennis) for IT teams across Baner, Balewadi, and Hinjewadi.",
  },
]

export default function PadelLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    sportsActivityLocationJsonLd(
      "The Life Sports Padel Court",
      "International-standard padel court with shock-absorbing turf and tempered glass in Baner, Pune.",
      PATH
    ),
    faqPageJsonLd(PADEL_FAQS),
  ]

  return (
    <div className="min-h-screen">
      <JsonLd data={schema} />
      {children}
    </div>
  )
}