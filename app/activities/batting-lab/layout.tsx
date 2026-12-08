import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/activities/batting-lab"

export const metadata = {
  title: "The Batting Lab - Solo Cricket Practice Net | Practice Without Partner",
  description:
    "Practice cricket batting solo with a bowling machine in Pune. 30 balls for ₹200 with full protective gear & dedicated operator. Book your slot today.",
  alternates: {
    canonical: PATH,
  },
}

const BATTING_LAB_FAQS = [
  {
    question: "Can I really come alone and get batting practice without a partner?",
    answer:
      "Yes. The Batting Lab is designed specifically for batting practice without a partner. Our bowling machine delivers the balls and our lane operator assists with feeding and speed adjustments.",
  },
  {
    question: "What do I get in the ₹200 (30-ball) solo session?",
    answer:
      "You get 30 balls (5 overs) inside a solo cricket practice net with operator assistance, plus access to basic protective gear (helmet with grill, pads, gloves, thigh guard) and a common bat.",
  },
  {
    question: 'How does the "One Over Free" opening offer work?',
    answer:
      "New visitors can claim 6 free balls (1 over) during designated weekday off-peak hours (Monday to Friday, 10:00 AM to 4:00 PM), subject to availability and one claim per mobile number.",
  },
  {
    question: "Do I need to bring my own cricket kit?",
    answer:
      "You don't need a full kit to start. Basic protective gear and common bats are provided for paid sessions. Wear an ab-guard-bring your own or purchase a new one at the counter-and wear flat rubber-soled shoes.",
  },
  {
    question: "Is this suitable for beginners as well as regular players?",
    answer:
      "Yes. Because our operator controls the machine speed and ball feed, beginners can start at comfortable speeds to build timing and confidence, while experienced players can test faster deliveries and longer spells.",
  },
]

export default function BattingLabLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    sportsActivityLocationJsonLd(
      "The Batting Lab - Solo Cricket Practice Net",
      "Solo cricket batting practice with bowling machine and operator assistance in Baner, Pune.",
      PATH
    ),
    faqPageJsonLd(BATTING_LAB_FAQS),
  ]

  return (
    <div className="min-h-screen">
      <JsonLd data={schema} />
      {children}
    </div>
  )
}