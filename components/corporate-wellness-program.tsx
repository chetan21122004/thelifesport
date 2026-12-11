"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  BadgePercent,
  Building2,
  CheckCircle,
  Heart,
  MapPin,
  Sparkles,
  Users,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CorporatePartnershipForm } from "@/components/corporate-partnership-form"
import { BOOKING_URL, SITE_LOCATION } from "@/lib/site"

const courtPrivileges = [
  {
    title: "Badminton Courts",
    desc: "Six BWF-approved, shock-absorbing indoor courts engineered for knee safety and high-performance rallies.",
    href: "/activities/badminton",
  },
  {
    title: "Padel Court",
    desc: "One of Pune’s fastest-growing racquet sports on our dedicated commercial padel court in Baner.",
    href: "/activities/padel",
  },
  {
    title: "Pickleball Courts",
    desc: "Fast-paced, social, and easy to pick up—ideal for after-office matches and team bonding.",
    href: "/activities/pickle-ball",
  },
  {
    title: "Table Tennis Courts",
    desc: "High-energy indoor tables for quick reflexes, lunch-hour rallies, and evening tournaments.",
    href: "/activities/table-tennis",
  },
  {
    title: "Cricket Nets & Solo Practice Net",
    desc: "Group cricket nets or train solo at The Batting Lab with bowling machine sessions—practice without a partner.",
    href: "/activities/batting-lab",
  },
]

const coachingPrivileges = [
  {
    title: "Badminton Coaching",
    desc: "Beginner to advanced skill development with structured batches.",
    href: "/activities/badminton-coaching-for-kids",
  },
  {
    title: "Gymnastics Coaching",
    desc: "Agility, flexibility, balance, and strength for kids and youth.",
    href: "/activities/gymnastics",
  },
]

const partnerBenefits = [
  "100% zero-cost employee perk—no retainers, setup fees, or HR admin overhead.",
  "Higher engagement and retention through benefits families use every week.",
  "Natural team bonding via doubles, corporate leagues, and active social hours.",
  `Prime Baner–Someshwarwadi location—minutes from IT parks in Hinjewadi, Balewadi, and Pashan.`,
]

const steps = [
  {
    step: "1",
    title: "Register Your Company",
    text: "HR or Admin shares basic company details to activate your corporate partnership.",
  },
  {
    step: "2",
    title: "Share With Your Team",
    text: "Circulate our digital welcome flyer on intranet, Slack/Teams, or HR email.",
  },
  {
    step: "3",
    title: "Show ID & Play",
    text: "Employees present a valid Company ID at booking or enrollment for an instant 6% discount.",
  },
]

const guidelines = [
  "Verification: Valid active Company ID required at booking or coaching enrollment.",
  "Family coverage: 6% coaching discount for employee plus immediate family (spouse and children) under verified employee ID.",
  "Non-transferable: Court booking privileges are for verified partner employees only—not external guests.",
  "Standard policies: Bookings, cancellations, rescheduling, and batches follow facility rules and slot availability.",
]

const faqs = [
  {
    q: "Is there any fee for a company to join?",
    a: "No. The program is free for partner companies. Employees pay only for their discounted court or coaching slot.",
  },
  {
    q: "Which facilities get the 6% court booking discount?",
    a: "Badminton, Padel, Pickleball, Table Tennis, Cricket Nets, and The Batting Lab solo cricket practice net in Baner, Pune.",
  },
  {
    q: "Can family members use the discount?",
    a: "Yes—spouse and children receive 6% off Badminton and Gymnastics coaching when registered under the employee’s corporate ID.",
  },
  {
    q: "How do employees claim the discount?",
    a: "Present a valid company ID at The Life Sports desk during booking or registration.",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function CorporateWellnessProgram() {
  const scrollToForm = () => {
    document.getElementById("corp-wellness-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.div
      id="corp-wellness"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/yuss.jpg"
          alt="Corporate wellness at The Life Sports Baner Pune"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/60" />
        <div className="container relative z-10 mx-auto px-4 py-20 text-center max-w-4xl">
          <Badge className="mb-6 bg-white/10 text-white border-white/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Zero cost to company
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            The Life Sports Corp Wellness &amp; Family Program
            <span className="block text-2xl md:text-3xl font-semibold mt-3 text-[#f39318]">
              Active Employees, Thriving Families
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
            Give your team a zero-cost corporate wellness advantage in {SITE_LOCATION.area}, Pune. Partner
            organizations unlock 6% off court bookings for employees and 6% off professional coaching for
            employees and immediate families.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={scrollToForm}
              className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-8 py-6"
            >
              Partner With Us (Zero Cost to Company)
            </Button>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10 w-full sm:w-auto"
              >
                <BadgePercent className="w-5 h-5 mr-2" />
                Claim Your 6% Employee Discount
              </Button>
            </a>
          </div>
          <p className="text-sm text-white/70 mt-4 max-w-lg mx-auto">
            Show your company ID at the desk when booking. Online booking available—discount applied on verification.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Elevate Workplace Energy &amp; Work-Life Balance at Zero Cost to Your Company
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Modern workplaces demand focus, long screen hours, and mental agility. The Life Sports Corp
            Wellness &amp; Family Program helps companies in Baner, Balewadi, Pashan, Aundh, and Hinjewadi turn
            fitness into an effortless habit—without adding a rupee to your HR budget.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether employees want an energizing post-work game or structured sports training for their children,
            our multi-sport facility brings fitness, stress relief, and community under one roof.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 bg-gray-50 border-y border-gray-200">
        <div className="container max-w-4xl mx-auto overflow-x-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Corporate Wellness &amp; Family Program — Benefit at a Glance
          </h2>
          <table className="w-full text-sm border border-gray-200 bg-white rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left p-3 font-semibold">Benefit</th>
                <th className="text-left p-3 font-semibold">6% discount applies to</th>
                <th className="text-left p-3 font-semibold">Who can use it</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">Court &amp; net bookings</td>
                <td className="p-3">
                  Badminton, Padel, Pickleball, Table Tennis, cricket nets &amp; The Batting Lab
                </td>
                <td className="p-3">Verified employees (partner companies)</td>
              </tr>
              <tr className="border-t border-gray-200 bg-gray-50/80">
                <td className="p-3 font-medium">Sports coaching</td>
                <td className="p-3">Kids&apos; badminton coaching, gymnastics batches</td>
                <td className="p-3">Employee, spouse &amp; children with valid corporate ID</td>
              </tr>
              <tr className="border-t border-gray-200">
                <td className="p-3 font-medium">Cost to company</td>
                <td className="p-3" colSpan={2}>
                  ₹0 — employees pay only their discounted slot; HR shares the program flyer
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Privileges */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            What Your Team &amp; Their Families Unlock
          </h2>

          <div className="mb-14">
            <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#f39318]" />
              6% Off Court &amp; Net Bookings (Active Employees)
            </h3>
            <p className="text-gray-600 mb-6">
              Unwind after work or sharpen your game with a flat 6% corporate discount across our arenas:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {courtPrivileges.map((item) => (
                <Link key={item.title} href={item.href}>
                  <Card className="h-full hover:border-[#f39318]/40 hover:shadow-md transition-all">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg text-[#FF5500]">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-gray-600">{item.desc}</CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#f39318]" />
              6% Off Sports Coaching (Employees &amp; Immediate Family)
            </h3>
            <p className="text-gray-600 mb-6">
              Wellness beyond the office—discounts for employees, spouses, and children:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
              {coachingPrivileges.map((item) => (
                <Link key={item.title} href={item.href}>
                  <Card className="h-full hover:border-[#f39318]/40 hover:shadow-md transition-all">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-gray-600">{item.desc}</CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HR benefits */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Leading Pune Companies Partner With The Life Sports
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {partnerBenefits.map((text) => (
              <div key={text} className="flex gap-3 items-start">
                <CheckCircle className="w-6 h-6 text-[#f39318] shrink-0 mt-0.5" />
                <p className="text-gray-200">{text}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-10 text-gray-400 text-sm">
            <MapPin className="w-4 h-4 text-[#f39318]" />
            {SITE_LOCATION.fullAddress}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Seamless Onboarding in Under 24 Hours
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <Card key={s.step} className="text-center border-2 border-orange-100">
                <CardHeader>
                  <div
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white font-bold text-xl flex items-center justify-center mx-auto mb-2"
                    aria-hidden
                  >
                    {s.step}
                  </div>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 text-sm">{s.text}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Program Rules at a Glance</h2>
          <ul className="space-y-4">
            {guidelines.map((rule) => (
              <li key={rule} className="flex gap-3 bg-white p-4 rounded-lg shadow-sm">
                <Building2 className="w-5 h-5 text-[#f39318] shrink-0" />
                <span className="text-gray-700 text-sm">{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.q}>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 text-sm">{faq.a}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section id="corp-wellness-form" className="py-20 px-4 bg-gradient-to-r from-[#f39318] to-[#FF5500]">
        <div className="container max-w-4xl mx-auto text-center">
          <Users className="w-12 h-12 text-white mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bring The Life Sports Corp Wellness &amp; Family Program to Your Workplace
          </h2>
          <p className="text-white/90 mb-10 max-w-2xl mx-auto">
            Ready to offer your team and their families a healthier, more active lifestyle in Pune? Connect
            with our corporate partnership team today.
          </p>
          <Card className="p-6 md:p-10 shadow-2xl">
            <CorporatePartnershipForm />
          </Card>
        </div>
      </section>
    </motion.div>
  )
}