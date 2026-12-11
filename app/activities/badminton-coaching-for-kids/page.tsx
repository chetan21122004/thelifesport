import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { BadmintonCoachingPricing } from "@/components/badminton-coaching-pricing"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BOOKING_URL,
  SITE_LOCATION,
  whatsAppMessages,
  whatsAppUrl,
} from "@/lib/site"

const levels = [
  {
    level: "Beginner",
    focus: "Grip, ready position, serving, basic footwork and short rallies",
  },
  {
    level: "Developing player",
    focus:
      "Moving back into position, playing clears and drops, and controlling shots at the net",
  },
  {
    level: "Intermediate",
    focus:
      "More consistent rallies, shot selection, and singles and doubles tactics in practice matches",
  },
]

const steps = [
  "Tell us about your child — age, whether they've played before, and which days work for your family.",
  "Check trial availability — our team will confirm the slot and what to bring.",
  "Choose a regular batch — we'll explain the recommended level, weekly schedule and current fees before you enrol.",
]

const trialUrl = whatsAppUrl(whatsAppMessages.kidsBadmintonTrial)

export default function KidsBadmintonCoachingPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[80vh] flex items-center py-16">
        <div className="absolute inset-0">
          <img
            src="/images/badminton_plyr1.jpg"
            alt="Kids badminton coaching at The Life Sports Baner Pune"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Kids&apos; Badminton Coaching in Baner, Pune
            <span className="block text-xl md:text-2xl font-semibold text-[#f39318] mt-3">
              From their first serve to a rally they&apos;re proud of
            </span>
          </h1>
          <p className="text-lg text-white/90 mt-6 max-w-2xl">
            Give your child a place to learn badminton, make friends and enjoy being active. Our
            experienced, certified coaches help children build good technique and grow in confidence
            through drills, games and practice matches on six indoor courts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href={trialUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Request a Trial Session
              </Button>
            </a>
            <a href="#pricing">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10"
              >
                View Batch Timings &amp; Fees
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Start at the Right Level</h2>
          <p className="text-gray-600 mb-8">
            We&apos;ll help you choose a starting batch based on your child&apos;s age, playing
            experience and current skills. Share your preferred days so we can check options that
            fit your family&apos;s schedule.
          </p>
          <div className="overflow-x-auto rounded-xl border shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Coaching level</th>
                  <th className="px-6 py-4 font-semibold">What your child will practise</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((row, i) => (
                  <tr key={row.level} className={i % 2 === 0 ? "bg-white" : "bg-orange-50/50"}>
                    <td className="px-6 py-4 font-semibold text-gray-900">{row.level}</td>
                    <td className="px-6 py-4 text-gray-600">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Meet Your Child&apos;s Coaches
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
            The Life Sports&apos; experienced, certified badminton coaches guide children from basic
            movement to building a point. Coaching takes place on six indoor courts with
            BWF-approved synthetic flooring at Someshwarwadi, near Hotel Green Park.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>The Life Sports Coaching Team</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600 text-sm space-y-2">
                <p>
                  Certified coaches lead beginner through intermediate batches. Coach names,
                  certificate details and current batch assignments are displayed at reception and
                  updated here when schedules change.
                </p>
                <p className="text-[#FF5500] font-medium">
                  Ask at the desk for the coach taking your child&apos;s trial session.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-50 to-white border-orange-100">
              <CardContent className="p-6 flex flex-col justify-center h-full">
                <p className="text-gray-700 mb-4">
                  Need a court for pay-and-play instead?
                </p>
                <Link href="/activities/badminton">
                  <Button variant="outline" className="border-[#f39318] text-[#FF5500]">
                    Book a Badminton Court
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-3">
                  <Button className="w-full bg-gradient-to-r from-[#f39318] to-[#FF5500]">
                    Book Online
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">How to Get Started</h2>
          <ol className="max-w-2xl mx-auto mt-8 space-y-4">
            {steps.map((text, i) => (
              <li key={text} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-[#f39318] text-white flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <span className="text-gray-700 pt-1">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="py-12 px-4 bg-white">
        <div className="container max-w-6xl mx-auto">
          <BadmintonCoachingPricing />
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "Can my child start as a complete beginner?",
                a: "Yes. Share your child's age and preferred days so we can check a suitable beginner batch.",
              },
              {
                q: "What should my child bring to the first session?",
                a: "Comfortable sportswear, clean non-marking indoor court shoes and a water bottle. Ask about racket availability at the desk.",
              },
              {
                q: "How do I find the current fee and timetable?",
                a: "Use the batch table above or WhatsApp us with age and preferred days for the latest schedule and fees.",
              },
              {
                q: "Where are classes held?",
                a: SITE_LOCATION.fullAddress,
              },
            ].map((faq) => (
              <Card key={faq.q}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600">{faq.a}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white text-center">
        <div className="container max-w-xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Ready to get your child on court?</h2>
          <a href={trialUrl} target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="secondary" className="text-lg px-10 py-6 text-gray-900">
              Ask About a Trial on WhatsApp
            </Button>
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <a
              href={SITE_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
            <a href={`tel:${SITE_LOCATION.phone}`} className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {SITE_LOCATION.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}