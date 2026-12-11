export const BOOKING_URL = "https://booking.thelifesports.in/bookings"

export const WHATSAPP_NUMBER = "919767755977"

export function whatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_SECONDARY_DISPLAY = "+91 99220 84730"
export const WHATSAPP_SECONDARY_NUMBER = "919922084730"

export const whatsAppMessages = {
  kidsBadmintonTrial:
    "Hi, I'd like to ask about a kids' badminton trial at The Life Sports, Baner. Child's age: \nPreferred days: ",
  danceClasses:
    "Hi, I'd like to ask about current dance/music/movement batches at Rhythm Studio, The Life Sports.",
  rhythmStudio:
    "Hi, I'd like to check Rhythm Studio availability and rates at The Life Sports. Activity: \nDate/time: \nGroup size: ",
  rhythmStudioVisit:
    "Hi, I'd like to arrange a walkthrough of Rhythm Studio at The Life Sports.",
}

export const SITE_LOCATION = {
  name: "The Life Sports",
  area: "Baner–Someshwarwadi",
  streetAddress: "19/1B/1, Near Hotel Green Park, Someshwarwadi Road, Someshwarwadi",
  addressLocality: "Pune",
  postalCode: "411008",
  addressRegion: "Maharashtra",
  addressCountry: "IN",
  fullAddress:
    "19/1B/1, Near Hotel Green Park, Someshwarwadi Road, Someshwarwadi, Pune-411008, Maharashtra, India",
  mapsUrl: "https://maps.google.com/?q=The+Life+Sports+Academy+Pune",
  phone: "+919767755977",
  phoneDisplay: "+91 97677 55977",
  email: "thelifesports77@gmail.com",
  hoursDisplay: "Daily 6:00 AM - 11:00 PM",
  openingHours: ["Mo-Su 06:00-23:00"],
  url: "https://www.thelifesports.in",
}