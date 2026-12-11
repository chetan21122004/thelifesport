import React from "react"
import { JsonLd } from "@/components/seo/json-ld"
import { faqPageJsonLd, sportsActivityLocationJsonLd } from "@/lib/seo-schema"

const PATH = "/corporate-events"

export const metadata = {
  title: "The Life Sports Corp Wellness & Family Program | Baner, Pune",
  description:
    "Partner with The Life Sports, Baner Pune for zero-cost corporate wellness. Employees get 6% off Badminton, Padel, Pickleball, Table Tennis, Solo Cricket Nets & family coaching.",
  alternates: {
    canonical: PATH,
  },
}

const CORP_WELLNESS_FAQS = [
  {
    question:
      "Is there any fee for a company to join The Life Sports Corp Wellness & Family Program?",
    answer:
      "No. The program is completely free for partner companies. Only the individual employee or family member pays for their discounted court slot or coaching batch.",
  },
  {
    question:
      "Which sports facilities are covered under the 6% employee court booking discount?",
    answer:
      "Employees receive 6% off slot bookings for Badminton Courts, Padel Court, Pickleball Courts, Table Tennis Courts, Cricket Nets, and The Life Sports Solo Cricket Practice Net in Baner, Pune.",
  },
  {
    question: "Can an employee's spouse or children use the 6% discount?",
    answer:
      "Yes. Immediate family members (spouse and children) receive a 6% discount on Badminton Coaching and Gymnastics Coaching when registered under the employee's valid corporate ID.",
  },
  {
    question: "How do employees claim the 6% discount?",
    answer:
      "Employees simply present their valid company ID card during booking or registration at The Life Sports desk (or use their assigned corporate verification process).",
  },
]

export default function CorporateEventsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const schema = [
    sportsActivityLocationJsonLd(
      "The Life Sports Corp Wellness & Family Program",
      "Zero-cost corporate wellness partnership with 6% employee discounts on courts and family coaching in Baner, Pune.",
      PATH
    ),
    faqPageJsonLd(CORP_WELLNESS_FAQS),
  ]

  return (
    <div className="min-h-screen">
      <JsonLd data={schema} />
      {children}
    </div>
  )
}