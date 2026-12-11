import Link from "next/link"
import {
  ArrowRight,
  Car,
  CheckCircle,
  MessageCircle,
  Music,
  Snowflake,
  Sparkles,
  Users,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { whatsAppMessages, whatsAppUrl } from "@/lib/site"

const programs = [
  {
    title: "Shiamak Davar Institute for Performing Arts",
    subtitle: "15+ years on campus",
    description:
      "India's most trusted contemporary dance curriculum for kids, teens and adults—confidence, discipline and stage-ready performance in a supportive group environment.",
    icon: Sparkles,
  },
  {
    title: "Kilbil Music Classes",
    subtitle: "Rhythm & foundation for young learners",
    description:
      "Structured music learning that builds listening skills, timing and joy in making music—ideal for children starting their performing-arts journey.",
    icon: Music,
  },
  {
    title: "Enjoy Ball",
    subtitle: "Toddler & kids motor skills",
    description:
      "Play-based movement sessions that develop balance, coordination and social skills through guided games—perfect for little ones before formal sport or dance.",
    icon: Users,
  },
]

const parentReasons = [
  "1,000 sq. ft. air-conditioned Rhythm Studio with a clear, pillar-less floor plan",
  "Ground-floor access and on-site parking at our Baner–Someshwarwadi campus",
  "Same trusted address as six indoor badminton courts and family sports programs",
  "Professional sound, mirrors and cushioned flooring suited to dance and music",
]

const faqs = [
  {
    q: "Where are classes held?",
    a: "All listed programs run inside Rhythm Studio at The Life Sports, 19/1B/1 Someshwarwadi Road, near Hotel Green Park, Baner–Pashan, Pune 411008.",
  },
  {
    q: "Can I visit the studio before enrolling?",
    a: "Yes. Message us to arrange a walkthrough when a batch is not in session so you can see the space and ask about the right program for your child.",
  },
  {
    q: "Is Rhythm Studio only for enrolled students?",
    a: "Class batches use the studio on a fixed schedule. Yoga instructors, Zumba hosts, theatre groups and corporates can also hire the space—see our Rhythm Studio rental page.",
  },
]

const batchesUrl = whatsAppUrl(whatsAppMessages.danceClasses)

export default function DancePage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-[85vh] flex items-center py-16">
        <div className="absolute inset-0">
          <img
            src="/images/rythm_studio.jpg"
            alt="Rhythm Studio dance and music classes Baner Pune"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40" />
        </div>
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <Badge className="mb-4 bg-[#f39318]/90 text-white border-0 uppercase tracking-wide">
            Baner · Pashan · Someshwarwadi
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Dance, Music &amp; Movement at Rhythm Studio
          </h1>
          <p className="text-xl md:text-2xl font-semibold text-[#f39318] mt-4">
            1,000 sq. ft. air-conditioned, pillar-less studio on The Life Sports campus
          </p>
          <p className="text-lg text-white/90 mt-6 max-w-2xl">
            From Shiamak Davar dance to Kilbil Music and Enjoy Ball for toddlers, families in
            Baner and Pashan choose one address for performing arts and sport under the same roof.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8 items-start">
            <a href={batchesUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#f39318] to-[#FF5500] text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Ask About Batches
              </Button>
            </a>
            <Link href="/rent-a-studio">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white bg-transparent hover:bg-white/10"
              >
                Explore Rhythm Studio Rentals
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Programs</h2>
          <p className="text-gray-600 mb-10 max-w-2xl">
            Enrol in long-running class partnerships on campus, or hire the studio for your own
            sessions when slots are available.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program) => (
              <Card key={program.title} className="border-0 shadow-lg h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#f39318] to-[#FF5500] flex items-center justify-center mb-3">
                    <program.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl leading-snug">{program.title}</CardTitle>
                  <p className="text-sm font-semibold text-[#f39318]">{program.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Parents Love Learning Here
            </h2>
            <ul className="space-y-3">
              {parentReasons.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-[#f39318] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Snowflake, label: "Fully air-conditioned" },
              { icon: Sparkles, label: "Pillar-less floor" },
              { icon: Car, label: "Campus parking" },
              { icon: Music, label: "Pro sound & mirrors" },
            ].map((spec) => (
              <Card key={spec.label} className="text-center p-6 border-0 shadow-md">
                <spec.icon className="w-8 h-8 text-[#f39318] mx-auto mb-2" />
                <p className="font-medium text-gray-800 text-sm">{spec.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">FAQs</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-lg text-gray-900">{faq.q}</h3>
                <p className="text-gray-600 mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a href={batchesUrl} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp: Ask About Batches
              </Button>
            </a>
            <Link href="/rent-a-studio">
              <Button variant="outline">Explore Rhythm Studio Rentals</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}