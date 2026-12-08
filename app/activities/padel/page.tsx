import Link from "next/link"
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Shield,
  Sparkles,
  Users,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PADEL_HERO_IMAGE, PADEL_SECONDARY_IMAGE } from "@/lib/activity-images"
import { BOOKING_URL, SITE_LOCATION, whatsAppUrl } from "@/lib/site"

const corporateWhatsApp = whatsAppUrl(
  "Hi, I'd like to enquire about corporate Padel events at The Life Sports, Baner."
)

const pricingRows = [
  {
    slot: "Morning & Daytime (Off-Peak)",
    days: "Mon - Fri (6:00 AM - 4:00 PM)",
    court: "₹1,200 / hr",
    perPlayer: "₹300 / player",
  },
  {
    slot: "Evening Prime Time",
    days: "Mon - Fri (4:00 PM - 11:00 PM)",
    court: "₹1,800 / hr",
    perPlayer: "₹450 / player",
  },
  {
    slot: "Weekend & Public Holidays",
    days: "Sat - Sun (All Day)",
    court: "₹2,000 / hr",
    perPlayer: "₹500 / player",
  },
  {
    slot: "Padel Racket Rental",
    days: "All Slots",
    court: "₹150 / racket",
    perPlayer: "Optional add-on at reception",
  },
]

const etiquette = [
  "Non-marking footwear mandatory-clean court or sports shoes only; studs and barefoot play are not permitted.",
  "Maximum 4 players on court per booking; spectators can watch from the courtside lounge.",
  "Avoid leaning, jumping against, or striking tempered glass walls and mesh with your racket.",
  "Free rescheduling up to 12 hours before your slot. Cancellations within 12 hours are non-refundable unless weather makes play unsafe.",
]

const faqs = [
  {
    q: "Where is The Life Sports Padel Court located?",
    a: "We are in Baner–Someshwarwadi, Pune, with 5–10 minute access from Pashan, Sus Road, Balewadi, and Aundh. On-site parking is available.",
  },
  {
    q: "Do I need to bring my own Padel racket and balls?",
    a: "No. Rental rackets and fresh pressurized ball tubes are available at reception for every slot.",
  },
  {
    q: "Can beginners book without prior experience?",
    a: "Absolutely. Most beginners sustain exciting rallies within their first 10 minutes on court.",
  },
  {
    q: "Do you host corporate tournaments and group bookings?",
    a: "Yes-custom corporate evenings, team-building tournaments, and multi-sport combos with Badminton, Cricket Nets, and Table Tennis.",
  },
]

export default function PadelPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[90vh] flex py-5 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={PADEL_HERO_IMAGE}
            alt="International standard glass padel court with shock absorbing turf at The Life Sports Baner Pune"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-transparent" />
        </div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <Badge className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white border-none">
                <Award className="w-4 h-4 mr-2" />
                International-Standard Court
              </Badge>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Pune&apos;s Premier International-Standard
                <span className="block bg-gradient-to-r from-[#f39318] to-[#FF5500] bg-clip-text text-transparent">
                  Padel Court in Baner
                </span>
              </h1>

              <p className="text-xl text-gray-200 leading-relaxed max-w-lg">
                Fast-paced, social, and built for peak performance. Play on knee-friendly,
                tournament-grade shock-absorbing turf inside a world-class glass-walled court at
                The Life Sports, {SITE_LOCATION.area}.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#f39318] to-[#FF5500] hover:from-[#e8840f] hover:to-[#e54d00] text-lg px-8 py-6"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Book Your Court Now
                  </Button>
                </a>
                <Link href="/corporate-events">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-6 border-white text-gray-900 bg-white hover:bg-gray-100"
                  >
                    Corporate &amp; Group Events
                  </Button>
                </Link>
              </div>

              <Badge variant="outline" className="border-[#f39318] text-[#f39318] bg-black/30">
                <Sparkles className="w-4 h-4 mr-2" />
                Launch Special: 25% OFF first booking + 4 complimentary racket rentals (opening
                fortnight)
              </Badge>
            </div>

            <div className="hidden lg:block">
              <div className="relative rounded-2xl shadow-2xl overflow-hidden aspect-[4/3] border-4 border-white/10">
                <img
                  src={PADEL_SECONDARY_IMAGE}
                  alt="Padel players on international turf court at The Life Sports"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            World-Class Infrastructure. Zero Compromise on Joint Safety.
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Whether you are competitive or brand new to padel, our Baner facility delivers an
            unmatched playing experience.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "International Dimensions & Glass",
                text: "Tournament-spec tempered glass walls and precision-tensioned steel mesh for true, predictable rebounds.",
              },
              {
                title: "Pro Shock-Absorbing Turf",
                text: "High-density cushioned artificial turf reduces impact on knees and ankles with superior grip for lateral movement.",
              },
              {
                title: "Broadcast-Quality LED Lighting",
                text: "Anti-glare overhead lighting for crystal-clear ball visibility in late-evening and night matches.",
              },
              {
                title: "Rackets & Balls at Reception",
                text: "Rent carbon and fiberglass rackets or pick up fresh pressurized ball tubes at the desk.",
              },
              {
                title: "Courtside Players' Lounge",
                text: "Unwind, hydrate, and watch live rallies from comfortable seating beside the court.",
              },
              {
                title: "Easy Online Booking",
                text: "Reserve 60- or 90-minute slots online in under 30 seconds-prime evening and weekend times fill fast.",
              },
            ].map((item) => (
              <Card key={item.title} className="border-2 hover:border-[#f39318]/40 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600">{item.text}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Easy to Pick Up. Impossible to Put Down.
            </h2>
            <p className="text-gray-600 mb-6">
              Padel combines tennis and squash into the world&apos;s fastest-growing social racquet
              sport:
            </p>
            <ul className="space-y-4">
              {[
                "Always doubles (2 vs 2) on a court roughly one-third the size of tennis-fast, tactical rallies.",
                "Play off the glass: the ball must bounce once on your side; you can use the walls after the bounce.",
                "Underhand serves & tennis scoring (15, 30, 40, Game)-most players rally within five minutes.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-[#f39318] shrink-0 mt-0.5" />
                  <span className="text-gray-700">{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="bg-gradient-to-br from-[#f39318]/10 to-[#FF5500]/10 border-orange-200">
            <CardContent className="p-8">
              <p className="text-lg font-medium text-gray-900 mb-4">
                Looking for solo cricket reps instead?
              </p>
              <p className="text-gray-600 mb-6">
                Try{" "}
                <Link href="/activities/batting-lab" className="text-[#FF5500] font-semibold underline">
                  The Batting Lab
                </Link>
                -solo cricket practice net with bowling machine, no partner needed.
              </p>
              <Link href="/activities/batting-lab">
                <Button className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">
                  Explore The Batting Lab
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Simple, Transparent Court Pricing
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Split a 60-minute booking across four players for premium padel near Pashan, Balewadi,
            and Sus Road.
          </p>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-orange-100">
            <table className="w-full text-left">
              <thead className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Time Slot</th>
                  <th className="px-6 py-4 font-semibold">Days</th>
                  <th className="px-6 py-4 font-semibold">Court Rate / Hr</th>
                  <th className="px-6 py-4 font-semibold">Per Player (4)</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, i) => (
                  <tr key={row.slot} className={i % 2 === 0 ? "bg-white" : "bg-orange-50/50"}>
                    <td className="px-6 py-4 font-medium text-gray-900">{row.slot}</td>
                    <td className="px-6 py-4 text-gray-600">{row.days}</td>
                    <td className="px-6 py-4 font-semibold text-[#FF5500]">{row.court}</td>
                    <td className="px-6 py-4 text-gray-700">{row.perPlayer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center mt-10">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-10 py-6">
                <Calendar className="w-5 h-5 mr-2" />
                Reserve Your Padel Slot Now
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10 flex items-center justify-center gap-2">
            <Shield className="w-8 h-8 text-[#f39318]" />
            Smooth Games Start With Simple Rules
          </h2>
          <ul className="space-y-4">
            {etiquette.map((rule) => (
              <li
                key={rule}
                className="flex gap-3 p-4 bg-white rounded-lg border border-gray-100 shadow-sm"
              >
                <CheckCircle className="w-5 h-5 text-[#f39318] shrink-0 mt-0.5" />
                <span className="text-gray-700">{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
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

      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Rally on Pune&apos;s Best Padel Turf?</h2>
          <p className="text-lg text-gray-300">
            Prime evening and weekend slots fill fast. Book online or reach out for corporate
            packages.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-left max-w-xl mx-auto">
            <div className="flex gap-3">
              <MapPin className="w-6 h-6 text-[#f39318] shrink-0" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-sm text-gray-400">{SITE_LOCATION.fullAddress}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="w-6 h-6 text-[#f39318] shrink-0" />
              <div>
                <p className="font-semibold">Timings</p>
                <p className="text-sm text-gray-400">{SITE_LOCATION.hoursDisplay}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-8 py-6"
              >
                Book Your Court
              </Button>
            </a>
            <a href={corporateWhatsApp} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10 hover:text-white"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Enquire Corporate Events
              </Button>
            </a>
            <a href={`tel:${SITE_LOCATION.phone}`}>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white/40 text-white bg-transparent hover:bg-white/10 hover:text-white"
              >
                <Phone className="w-5 h-5 mr-2" />
                {SITE_LOCATION.phoneDisplay}
              </Button>
            </a>
          </div>

          <p className="text-sm text-gray-500">
            <Link href="/corporate-events" className="text-[#f39318] underline">
              Corporate &amp; group events
            </Link>{" "}
            ·{" "}
            <Link href="/activities/badminton" className="text-[#f39318] underline">
              BWF Badminton
            </Link>{" "}
            ·{" "}
            <Link href="/activities/batting-lab" className="text-[#f39318] underline">
              The Batting Lab
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}