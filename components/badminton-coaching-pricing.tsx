"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Award, Briefcase, Clock, Phone, Sparkles, Target, Trophy, Users } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type CoachingPlan = {
  label: string
  detail: string
  price: string
  highlight?: boolean
}

type CoachingProgram = {
  id: string
  name: string
  subtitle: string
  schedule: string
  icon: LucideIcon
  accent: string
  plans?: CoachingPlan[]
  flatPrice?: string
  footnote?: string
}

const EVENING_SLOT = "5:00 PM – 8:00 PM"

const PROGRAMS: CoachingProgram[] = [
  {
    id: "beginner",
    name: "Beginner",
    subtitle: "Foundations, footwork & match basics",
    schedule: EVENING_SLOT,
    icon: Users,
    accent: "from-emerald-500 to-teal-600",
    plans: [
      { label: "5 days / week", detail: "Monday – Friday", price: "₹5,310", highlight: true },
      { label: "3 days / week", detail: "Mon, Wed, Fri", price: "₹3,540" },
      { label: "2 days / week", detail: "Tue, Thu", price: "₹2,360" },
    ],
  },
  {
    id: "basic",
    name: "Basic",
    subtitle: "Structured skill progression",
    schedule: EVENING_SLOT,
    icon: Target,
    accent: "from-sky-500 to-blue-600",
    plans: [
      { label: "5 days / week", detail: "Monday – Friday", price: "₹6,490", highlight: true },
      { label: "3 days / week", detail: "Mon, Wed, Fri", price: "₹4,720" },
    ],
  },
  {
    id: "higher-basic",
    name: "Higher Basic",
    subtitle: "Six-day intensive development track",
    schedule: "4:00–5:30 PM or 5:00–6:30 PM",
    icon: Award,
    accent: "from-violet-500 to-purple-600",
    flatPrice: "₹7,670",
    footnote: "Monday – Saturday",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    subtitle: "Competitive drills & tactical play",
    schedule: "4:00–5:30 PM or 5:00–6:30 PM",
    icon: Trophy,
    accent: "from-[#f39318] to-[#FF5500]",
    plans: [
      { label: "6 days / week", detail: "Full weekly program", price: "₹8,260", highlight: true },
      { label: "3 days / week", detail: "Tue, Thu, Sat", price: "₹5,310" },
    ],
  },
  {
    id: "corporate",
    name: "Corporate",
    subtitle: "Team batches for workplaces",
    schedule: EVENING_SLOT,
    icon: Briefcase,
    accent: "from-slate-600 to-gray-800",
    plans: [
      { label: "5 days / week", detail: "Monday – Friday", price: "₹6,490", highlight: true },
      { label: "3 days / week", detail: "Mon, Wed, Fri", price: "₹4,130" },
    ],
    footnote: "Feather shuttle add-on: ₹1,000",
  },
]

function ProgramCard({ program, index }: { program: CoachingProgram; index: number }) {
  const Icon = program.icon
  const fromPrice =
    program.plans?.reduce((min, p) => {
      const n = parseInt(p.price.replace(/\D/g, ""), 10)
      return n < min ? n : min
    }, Infinity) ?? null

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className={cn(program.id === "intermediate" && "lg:col-span-2")}
    >
      <Card className="h-full overflow-hidden border border-gray-100/80 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/90 backdrop-blur-sm">
        <CardHeader className="pb-4 space-y-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div
                className={cn(
                  "shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br text-white shadow-md",
                  program.accent
                )}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xl font-bold text-gray-900 tracking-tight">{program.name}</h4>
                <p className="text-sm text-gray-500 mt-0.5">{program.subtitle}</p>
              </div>
            </div>
            {fromPrice != null && (
              <div className="text-right shrink-0">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">From</p>
                <p className="text-lg font-bold text-[#FF5500]">₹{fromPrice.toLocaleString("en-IN")}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="outline" className="border-gray-200 bg-gray-50 text-gray-700 font-normal">
              <Clock className="w-3 h-3 mr-1.5 text-[#f39318]" />
              {program.schedule}
            </Badge>
            <Badge className="bg-[#f39318]/10 text-[#c45f00] border-0 font-medium">GST included</Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {program.flatPrice ? (
            <div className="rounded-xl bg-gradient-to-br from-gray-50 to-orange-50/40 border border-orange-100/60 px-6 py-8 text-center">
              <p className="text-4xl font-black text-gray-900 tracking-tight">{program.flatPrice}</p>
              <p className="text-sm text-gray-500 mt-2">{program.footnote}</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {program.plans?.map((plan) => (
                <li
                  key={plan.label + plan.detail}
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-lg px-4 py-3.5 transition-colors",
                    plan.highlight
                      ? "bg-gradient-to-r from-[#f39318]/8 to-[#FF5500]/5 ring-1 ring-[#f39318]/20"
                      : "bg-gray-50/80 hover:bg-gray-50"
                  )}
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{plan.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{plan.detail}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-gray-900">{plan.price}</p>
                    {plan.highlight && (
                      <span className="text-[10px] font-semibold uppercase text-[#FF5500]">Best value</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {program.footnote && program.plans && (
            <p className="text-xs text-gray-500 mt-4 pt-3 border-t border-dashed border-gray-200">
              {program.footnote}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function BadmintonCoachingPricing() {
  return (
    <div className="mt-12 sm:mt-16">
      <div className="text-center mb-10 sm:mb-12 max-w-2xl mx-auto">
        <Badge className="mb-4 bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white border-0">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          K9 Coaching Programs
        </Badge>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          Badminton Coaching{" "}
          <span className="bg-gradient-to-r from-[#f39318] to-[#FF5500] bg-clip-text text-transparent">
            & Pricing
          </span>
        </h3>
        <p className="text-gray-600 mt-3 text-base sm:text-lg">
          Transparent monthly batches by skill level. Pick your weekly frequency—fees shown include GST.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {PROGRAMS.map((program, index) => (
          <ProgramCard key={program.id} program={program} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Link href="/contact">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#f39318] to-[#FF5500] hover:from-[#e8840f] hover:to-[#e54d00] text-lg px-10 py-6 shadow-lg shadow-orange-500/20"
          >
            <Phone className="w-5 h-5 mr-2" />
            Enquire About Coaching
          </Button>
        </Link>
        <p className="text-sm text-gray-500 text-center sm:text-left max-w-xs">
          Trial assessment & batch placement handled by the K9 team at reception.
        </p>
      </motion.div>
    </div>
  )
}