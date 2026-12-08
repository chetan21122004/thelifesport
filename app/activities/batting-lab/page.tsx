import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Shield,
  Target,
  Users,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BATTING_LAB_HERO_IMAGE,
  BATTING_LAB_SECONDARY_IMAGE,
} from "@/lib/activity-images"
import { BOOKING_URL, SITE_LOCATION, whatsAppUrl } from "@/lib/site"

const trialWhatsApp = whatsAppUrl(
  "Hi, I'd like to claim my 1st Over FREE at The Batting Lab (weekday off-peak)."
)
const bookWhatsApp = whatsAppUrl(
  "Hi, I'd like to book a solo cricket practice session at The Batting Lab."
)

const sessionSteps = [
  {
    step: "1. Check-In & Gear Up",
    detail:
      "Sign the safety waiver, pick your size, and put on mandatory protective gear (helmet with grill, pads, gloves, thigh guard; bring your own or buy a fresh ab-guard).",
    time: "~3 mins",
  },
  {
    step: "2. Speed & Ball Setup",
    detail:
      "Tell our operator your preferred pace, ball type, and line/length-or pick a match-style sequence. Only trained staff operate the machine.",
    time: "~2 mins",
  },
  {
    step: "3. Face Your Balls",
    detail:
      "Bat solo inside a dedicated safety net while the operator feeds and manages the bowling machine for smooth continuity.",
    time: "30 balls (5 overs)",
  },
  {
    step: "4. Reset or Extend",
    detail:
      "Done for the day, or grab a 60-ball Double Spell pack (₹340) on the spot if you're in the groove.",
    time: "Instant add-on",
  },
]

const pricingRows = [
  {
    name: "Opening Offer - 1st Over Free (6 Balls)",
    price: "₹0",
    note: "First-time visitors, Mon–Fri 10:00 AM - 4:00 PM; one per mobile number",
    highlight: true,
  },
  {
    name: "Off-Peak Happy Hour (30 Balls / 5 Overs)",
    price: "₹150",
    note: "Mon–Fri, 10:00 AM - 4:00 PM",
  },
  {
    name: "Solo Express (30 Balls / 5 Overs)",
    price: "₹200",
    note: "Core solo session with basic protective gear & common bat",
  },
  {
    name: "Double Spell Pack (60 Balls / 10 Overs)",
    price: "₹340",
    note: "Save ₹60 vs two separate 30-ball sessions",
  },
  {
    name: "Match Simulation (120 Balls / 20 Overs)",
    price: "₹600",
    note: "Extended high-volume session for serious batters",
  },
  {
    name: "Monthly Solo Pass (300 Balls / 10 × 30-Ball Credits)",
    price: "₹1,500",
    note: "Valid 45 days-ideal for consistent weekly practice",
  },
  {
    name: "Optional Add-On - Video Clip",
    price: "+₹50",
    note: "Shareable clip of your session sent to WhatsApp",
  },
]

const faqs = [
  {
    q: "Can I really come alone and get batting practice without a partner?",
    a: "Yes. The Batting Lab is designed specifically for batting practice without a partner. Our bowling machine delivers the balls and our lane operator assists with feeding and speed adjustments.",
  },
  {
    q: "What do I get in the ₹200 (30-ball) solo session?",
    a: "You get 30 balls (5 overs) inside a solo cricket practice net with operator assistance, plus access to basic protective gear (helmet with grill, pads, gloves, thigh guard) and a common bat.",
  },
  {
    q: 'How does the "One Over Free" opening offer work?',
    a: "New visitors can claim 6 free balls (1 over) during weekday off-peak hours (Monday to Friday, 10:00 AM to 4:00 PM), subject to availability and one claim per mobile number.",
  },
  {
    q: "Do I need to bring my own cricket kit?",
    a: "You don't need a full kit to start. Basic protective gear and common bats are provided for paid sessions. Wear an ab-guard-bring your own or purchase at the counter-and flat rubber-soled sports shoes.",
  },
  {
    q: "Is this suitable for beginners as well as regular players?",
    a: "Yes. Our operator controls machine speed and ball feed so beginners build timing and confidence, while experienced players can test faster deliveries and longer spells.",
  },
]

export default function BattingLabPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[90vh] flex py-5 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={BATTING_LAB_HERO_IMAGE}
            alt="Solo cricket practice net with bowling machine at The Batting Lab, Baner Pune"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <Badge className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white border-none">
                <Zap className="w-4 h-4 mr-2" />
                Practice Without Partner
              </Badge>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                The Batting Lab
                <span className="block text-2xl md:text-3xl mt-3 font-semibold text-[#f39318]">
                  Solo Cricket Practice Net
                </span>
              </h1>

              <p className="text-lg text-gray-200 leading-relaxed max-w-xl">
                Stop waiting on teammates. Step into a dedicated solo cricket batting practice net
                powered by a precision bowling machine and guided by an on-lane operator who sets
                your pace and keeps your session moving.
              </p>

              <ul className="space-y-2 text-gray-100">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f39318] shrink-0 mt-0.5" />
                  <span>
                    <strong>30 Balls Solo Session:</strong> Just ₹200 (includes basic protective
                    gear &amp; common bat)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f39318] shrink-0 mt-0.5" />
                  <span>
                    <strong>Opening Offer:</strong> 1st Over (6 Balls) FREE on weekday off-peak
                    slots (Mon–Fri 10 AM–4 PM; terms apply)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f39318] shrink-0 mt-0.5" />
                  <span>
                    <strong>Zero Partner Needed:</strong> Walk in solo and face consistent
                    deliveries at your speed
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#f39318] to-[#FF5500] hover:from-[#e8840f] hover:to-[#e54d00] text-lg px-8 py-6 w-full sm:w-auto"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Book Your Solo Slot
                  </Button>
                </a>
                <a href={trialWhatsApp} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-6 border-white text-gray-900 bg-white hover:bg-gray-100 w-full sm:w-auto"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Claim Free Trial Over
                  </Button>
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <motionCardImage />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Why &quot;Practice Without Partner&quot; Works
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Every cricketer knows the frustration: you have 30 to 45 minutes free after work,
            college, or a weekend match, you want to hit balls, and nobody else is available.
            Regular turf bookings often require splitting costs across multiple players or booking
            long blocks just to get meaningful reps.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            At The Batting Lab in {SITE_LOCATION.area}, we built the solo cricket practice net
            experience around one simple idea: your batting shouldn&apos;t depend on anyone
            else&apos;s schedule. Whether you&apos;re an IT professional unwinding after a shift, a
            college player sharpening timing against pace, or a weekend box-cricket hitter working on
            clean contact, our bowling machine delivers repeatable balls while our lane operator
            handles setup and feeding.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How a 30-Ball Solo Session Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Fast, structured, and safe-you spend your energy batting, not managing equipment.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-orange-100 shadow-lg">
            <table className="w-full text-left">
              <thead className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Step</th>
                  <th className="px-6 py-4 font-semibold">What Happens</th>
                  <th className="px-6 py-4 font-semibold">Time / Details</th>
                </tr>
              </thead>
              <tbody>
                {sessionSteps.map((row, i) => (
                  <tr key={row.step} className={i % 2 === 0 ? "bg-white" : "bg-orange-50/50"}>
                    <td className="px-6 py-4 font-medium text-gray-900">{row.step}</td>
                    <td className="px-6 py-4 text-gray-600">{row.detail}</td>
                    <td className="px-6 py-4 text-gray-800 font-medium whitespace-nowrap">
                      {row.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <motionCenterHeading
            title="Packages & Transparent Pricing"
            subtitle="Simple, upfront pricing with basic protective gear included on paid solo slots."
          />

          <div className="space-y-4">
            {pricingRows.map((row) => (
              <div
                key={row.name}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl border-2 transition-colors ${
                  row.highlight
                    ? "border-[#f39318] bg-orange-50"
                    : "border-gray-100 hover:border-orange-200"
                }`}
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{row.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{row.note}</p>
                </div>
                <span className="text-2xl font-bold text-[#FF5500] shrink-0">{row.price}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Free over: weekday off-peak only (Mon–Fri 10:00 AM - 4:00 PM), one claim per mobile
            number, subject to slot availability.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Built for Safety, Consistency &amp; Real Improvement
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <Users className="w-10 h-10 text-[#f39318] mb-2" />
                <CardTitle className="text-white">Dedicated Machine Operator</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                A trained staff member loads balls, adjusts pace and settings, and assists with lane
                flow so you stay focused on stance, balance, and shot selection.
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <Shield className="w-10 h-10 text-[#f39318] mb-2" />
                <CardTitle className="text-white">Safety-First Lane Discipline</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                One batter in the hitting zone at a time, mandatory helmet and protective gear, flat
                rubber-soled sports shoes only (no metal spikes), and clear safety boundaries.
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <Target className="w-10 h-10 text-[#f39318] mb-2" />
                <CardTitle className="text-white">Consistent Ball-to-Machine Pairing</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                We match ball types to compatible machines and inspect balls regularly so pace and
                bounce stay predictable for cricket bowling machine practice.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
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

      <section className="py-20 px-4 bg-gradient-to-r from-[#f39318] to-[#FF5500]">
        <div className="container mx-auto max-w-4xl text-center text-white space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Hit? Practice Without Partner Today.
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Claim your 1st Over Free on weekday off-peak hours or lock in a 30-ball Solo Express
            session for ₹200.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto pt-4">
            <div className="flex gap-3">
              <MapPin className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-sm text-white/90">{SITE_LOCATION.fullAddress}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-semibold">Timings</p>
                <p className="text-sm text-white/90">{SITE_LOCATION.hoursDisplay}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-semibold">Book</p>
                <a
                  href={`tel:${SITE_LOCATION.phone}`}
                  className="text-sm text-white/90 underline"
                >
                  {SITE_LOCATION.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 text-gray-900">
                Book Online
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a href={bookWhatsApp} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>

          <p className="text-sm">
            Also try{" "}
            <Link href="/activities/padel" className="underline font-medium">
              Padel in Baner
            </Link>{" "}
            or{" "}
            <Link href="/activities/badminton" className="underline font-medium">
              BWF Badminton
            </Link>{" "}
            at the same venue.
          </p>
        </div>
      </section>
    </div>
  )
}

function motionCardImage() {
  return (
    <div className="relative w-full">
      <div className="absolute -inset-4 bg-gradient-to-r from-[#f39318] to-[#FF5500] rounded-2xl blur opacity-20" />
      <div className="relative rounded-2xl shadow-2xl overflow-hidden aspect-[4/3] w-full">
        <img
          src={BATTING_LAB_SECONDARY_IMAGE}
          alt="Cricket bowling machine batting session at The Batting Lab Pune"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}

function motionCenterHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  )
}