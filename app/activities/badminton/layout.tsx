import React from "react"

export const metadata = {
  title: "Badminton Courts in Baner, Pune | Book Online | The Life Sports",
  description:
    "Book one of six BWF-approved indoor badminton courts in Baner–Someshwarwadi, Pune. Shock-absorbing flooring, online booking, and kids' coaching at The Life Sports.",
  alternates: { canonical: "/activities/badminton" },
}

export default function BadmintonLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen">{children}</div>
}