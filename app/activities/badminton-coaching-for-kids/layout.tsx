import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/activities/badminton-coaching-for-kids"

export const metadata = {
  title: "Kids' Badminton Coaching in Baner, Pune | The Life Sports",
  description:
    "Kids' badminton coaching in Baner with experienced, certified coaches and six indoor courts. Check beginner and junior batches, fees and trial availability.",
  alternates: { canonical: PATH },
}

const FAQS = [
  {
    question: "Can my child start as a complete beginner?",
    answer:
      "Yes. Share your child's age and preferred days so we can check a suitable beginner batch.",
  },
  {
    question: "What should my child bring to the first session?",
    answer:
      "Bring comfortable sportswear, clean non-marking indoor court shoes and a water bottle. Ask the desk about racket availability when confirming your session.",
  },
  {
    question: "How do I find the current fee and timetable?",
    answer:
      "Check the batch timetable on this page or message us with your child's age and preferred days. We'll confirm the current fee, weekly schedule and trial availability.",
  },
]

export default function KidsBadmintonLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    sportsActivityLocationJsonLd(
      "Kids' Badminton Coaching at The Life Sports",
      "Certified kids badminton coaching on six BWF-approved indoor courts in Baner–Someshwarwadi, Pune.",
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