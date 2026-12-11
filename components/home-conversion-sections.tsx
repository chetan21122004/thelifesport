"use client"

import Link from "next/link"
import {
  ArrowRight,
  Building2,
  MapPin,
  MessageCircle,
  Music,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BOOKING_URL,
  SITE_LOCATION,
  whatsAppUrl,
} from "@/lib/site"

const games = [
  { title: "Badminton", text: "Six BWF-approved courts—book online.", href: "/activities/badminton", coaching: "/activities/badminton-coaching-for-kids" },
  { title: "Padel", text: "International-standard court in Baner.", href: "/activities/padel" },
  { title: "Pickleball", text: "Social paddle sport for all levels.", href: "/activities/pickle-ball" },
  { title: "Table tennis", text: "Indoor tables for quick matches.", href: "/activities/table-tennis" },
  { title: "The Batting Lab", text: "Solo cricket net with bowling machine.", href: "/activities/batting-lab" },
]

const directionsUrl = whatsAppUrl(
  "Hi, please share directions to The Life Sports, Baner."
)

export function HomeConversionSections() {
  return (
  <>
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Find Your Game
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Book courts online or explore coaching—everything on one Baner campus.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.map((game) => (
              <Card key={game.title} className="border shadow-sm hover:border-[#f39318]/40 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-[#FF5500]">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-gray-600">{game.text}</p>
                  <div className="flex flex-wrap gap-2">
                    <Link href={game.href}>
                      <Button size="sm" variant="outline" className="border-[#f39318]/40">
                        Courts &amp; details
                      </Button>
                    </Link>
                    {"coaching" in game && game.coaching ? (
                      <Link href={game.coaching}>
                        <Button size="sm" className="bg-[#f39318]/90 hover:bg-[#f39318]">
                          Kids&apos; coaching
                        </Button>
                      </Link>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">
                Book a Court Online
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-4xl mx-auto text-center">
          <Users className="w-10 h-10 text-[#f39318] mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Give Your Child a Sport</h2>
          <p className="text-gray-600 mb-8">
            Structured coaching on the same campus where families play together.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            <Link href="/activities/badminton-coaching-for-kids">
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Kids&apos; Badminton Coaching</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600">
                  Certified coaches, six indoor courts, beginner to intermediate batches.
                </CardContent>
              </Card>
            </Link>
            <Link href="/activities/gymnastics">
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>Gymnastics</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600">
                  Strength, flexibility and confidence for young athletes.
                </CardContent>
              </Card>
            </Link>
          </div>
          <Link href="/activities/badminton-coaching-for-kids" className="inline-block mt-8">
            <Button variant="outline" className="border-[#f39318] text-[#f39318]">
              Explore Coaching
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="container max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Music className="w-10 h-10 text-[#f39318] mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Dance, Music &amp; Movement</h2>
            <p className="text-gray-600 mb-6">
              Shiamak Davar dance, Kilbil Music and Enjoy Ball at our 1,000 sq. ft. air-conditioned Rhythm
              Studio—or hire the studio for your own classes and workshops.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/activities/dance">
                <Button className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">Dance &amp; classes</Button>
              </Link>
              <Link href="/rent-a-studio">
                <Button variant="outline">Hire Rhythm Studio</Button>
              </Link>
            </div>
          </div>
          <img
            src="/images/rythm_studio.jpg"
            alt="Rhythm Studio at The Life Sports"
            className="rounded-2xl shadow-lg w-full object-cover max-h-80"
          />
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container max-w-3xl mx-auto text-center">
          <Building2 className="w-10 h-10 text-[#f39318] mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Corporate Wellness</h2>
          <p className="text-white/85 mb-8">
            Partner companies give employees 6% off court bookings and 6% off coaching for families—zero cost
            to HR.
          </p>
          <Link href="/corporate-events#corp-wellness">
            <Button size="lg" className="bg-gradient-to-r from-[#f39318] to-[#FF5500]">
              View Corp Wellness Program
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit The Life Sports</h2>
          <p className="text-gray-600 flex items-start justify-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-[#f39318] flex-shrink-0 mt-0.5" />
            <span>{SITE_LOCATION.fullAddress}</span>
          </p>
          <p className="text-gray-700 mb-8">
            Call{" "}
            <a href={`tel:${SITE_LOCATION.phone}`} className="text-[#f39318] font-medium">
              {SITE_LOCATION.phoneDisplay}
            </a>
            {" · "}
            WhatsApp also on{" "}
            <span className="font-medium">{SITE_LOCATION.phoneDisplay}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SITE_LOCATION.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-[#f39318] text-[#f39318] w-full sm:w-auto">
                Get Directions
              </Button>
            </a>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-gradient-to-r from-[#f39318] to-[#FF5500] w-full sm:w-auto">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
  </>
  )
}