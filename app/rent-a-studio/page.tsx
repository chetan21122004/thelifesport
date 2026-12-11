import Link from "next/link"
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle,
  Clock,
  MessageCircle,
  Mic2,
  Snowflake,
  Sparkles,
  Users,
  Wind,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RhythmStudioEnquiryForm } from "@/components/rhythm-studio-enquiry-form"
import { SITE_LOCATION, whatsAppMessages, whatsAppUrl } from "@/lib/site"

const specs = [
  { icon: Sparkles, title: "1,000 sq. ft. hall", text: "Pillar-less layout for unobstructed movement" },
  { icon: Snowflake, title: "Air conditioned", text: "Comfortable year-round for classes and rehearsals" },
  { icon: Mic2, title: "Sound system", text: "Hook up playlists, vocals or wireless mics" },
  { icon: Wind, title: "Mirrors & lighting", text: "Full-wall mirrors with even LED lighting" },
  { icon: Users, title: "Flexible capacity", text: "Ideal group size depends on activity—ask for your format" },
  { icon: Car, title: "Ground floor & parking", text: "Easy load-in on The Life Sports campus, Baner" },
]

const idealFor = [
  "Yoga, Pilates and mobility instructors",
  "Zumba, Bollywood fitness and dance cardio hosts",
  "Theatre, drama and music rehearsals",
  "Corporate workshops, offsites and team-building",
  "Photography and short-form video shoots",
  "Private trainers and pop-up masterclasses",
]

const tiers = [
  {
    name: "Hourly slots",
    detail: "Best for trial classes, one-off rehearsals or short shoots. Share date, time and headcount for a quote.",
  },
  {
    name: "Half-day / full-day",
    detail: "Block consecutive hours for workshops, intensives or production days with fewer changeovers.",
  },
  {
    name: "Recurring monthly",
    detail: "Fixed weekly slots for running your own batch alongside campus sports programs.",
  },
]

const campusPerks = [
  "Reception support and campus security at a established sports address families trust",
  "Access to restrooms, waiting areas and parking used by badminton and coaching visitors daily",
  "Optional add-ons: enquire about campus branding for corporate events or combined sports + studio packages",
]

const faqs = [
  {
    q: "Where is Rhythm Studio located?",
    a: SITE_LOCATION.fullAddress,
  },
  {
    q: "Do you publish rupee rates online?",
    a: "Tariffs vary by slot and duration. Submit the form or WhatsApp us—we reply with current hire rates before you confirm.",
  },
  {
    q: "Is equipment provided?",
    a: "The studio includes flooring, mirrors, AC, lighting and sound. Bring mats, props or camera gear specific to your session.",
  },
  {
    q: "Looking for Shiamak or kids' dance classes instead of hire?",
    a: "Visit our dance and movement page for enrolled class partnerships on the same campus.",
  },
]

const slotUrl = whatsAppUrl(whatsAppMessages.rhythmStudio)
const visitUrl = whatsAppUrl(whatsAppMessages.rhythmStudioVisit)

export default function RentAStudioPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[85vh] flex items-center py-16">
        <div className="absolute inset-0">
          <img
            src="/images/rythm_studio.jpg"
            alt="Rhythm Studio rental Baner Pune"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/50" />
        </div>
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <Badge className="mb-4 bg-white/15 text-white border-white/30 uppercase tracking-wide">
            Rhythm Studio · The Life Sports
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Hire Rhythm Studio in Baner, Pune
          </h1>
          <p className="text-xl text-[#f39318] font-semibold mt-4">
            Air-conditioned, pillar-less space for classes, rehearsals &amp; workshops
          </p>
          <p className="text-lg text-white/90 mt-6 max-w-2xl">
            Stop splitting your batch across uneven hotel banquet floors. Book a purpose-built
            movement studio on a active sports campus—minutes from Pashan, Balewadi and Aundh.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">
            <a href={slotUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Check Slot on WhatsApp
              </Button>
            </a>
            <a href={visitUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10"
              >
                Arrange a Walkthrough
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Studio Specifications</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.map((item) => (
              <Card key={item.title} className="border-0 shadow-md h-full">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#f39318]/15 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#f39318]" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{item.text}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who It&apos;s Ideal For</h2>
            <ul className="space-y-3">
              {idealFor.map((line) => (
                <li key={line} className="flex gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#f39318] flex-shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
            <Link
              href="/activities/dance"
              className="inline-flex items-center gap-2 mt-8 text-[#f39318] font-semibold hover:underline"
            >
              Explore dance classes on campus
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Campus Benefits</h2>
            <ul className="space-y-3">
              {campusPerks.map((line) => (
                <li key={line} className="flex gap-3 text-gray-700">
                  <Building2 className="w-5 h-5 text-[#f39318] flex-shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Flexible Booking</h2>
          <p className="text-center text-gray-600 mb-10">
            Tariffs are shared on enquiry so you get the right rate for your slot and group size.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <Card key={tier.name} className="border shadow-sm h-full">
                <CardHeader>
                  <Clock className="w-8 h-8 text-[#f39318] mb-2" />
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{tier.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">FAQs</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-lg">{faq.q}</h3>
                <p className="text-white/80 mt-2 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Rhythm Studio Enquiry</h2>
          <p className="text-gray-600 mb-8">
            Tell us your activity and preferred slot—we&apos;ll reply with availability and tariffs.
          </p>
          <RhythmStudioEnquiryForm />
        </div>
      </section>

      <section className="py-12 px-4 bg-white border-t text-center">
        <a href={slotUrl} target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp: Check Studio Availability
          </Button>
        </a>
      </section>
    </div>
  )
}