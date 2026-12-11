import { HomePageClient } from "@/components/home-page-client"

export const metadata = {
  title: "Sports Courts & Coaching in Baner, Pune | The Life Sports",
  description:
    "Book badminton, padel, pickleball, table tennis and cricket practice in Baner–Someshwarwadi. Kids' coaching, dance at Rhythm Studio, and corporate wellness in Pune.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return <HomePageClient />
}