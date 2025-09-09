import { type NextRequest, NextResponse } from "next/server"

const homestays = [
  {
    id: "1",
    name: "Tribal Heritage Homestay",
    description: "Experience authentic Santhali culture with a local family in traditional mud house.",
    location: "Dumka District",
    pricePerNight: 1200,
    maxGuests: 4,
    amenities: ["Traditional meals", "Cultural programs", "Nature walks", "Handicraft workshops"],
    images: ["/traditional-tribal-house.jpg"],
    host: "Mangal Soren Family",
    rating: 4.8,
    reviews: 23,
    ecoRating: 5,
    coordinates: { lat: 24.2676, lng: 87.2497 },
    availability: true,
  },
  {
    id: "2",
    name: "Forest Edge Eco Lodge",
    description: "Sustainable bamboo cottages near Betla National Park with wildlife viewing opportunities.",
    location: "Latehar District",
    pricePerNight: 2500,
    maxGuests: 6,
    amenities: ["Organic meals", "Wildlife safaris", "Bird watching", "Solar power"],
    images: ["/bamboo-eco-lodge-forest.jpg"],
    host: "Green Valley Collective",
    rating: 4.6,
    reviews: 18,
    ecoRating: 5,
    coordinates: { lat: 23.7957, lng: 84.1828 },
    availability: true,
  },
  {
    id: "3",
    name: "Artisan Village Stay",
    description: "Live with master craftsmen and learn traditional Dokra art and pottery.",
    location: "Khunti District",
    pricePerNight: 1800,
    maxGuests: 3,
    amenities: ["Art workshops", "Traditional cuisine", "Cultural immersion", "Craft shopping"],
    images: ["/traditional-artisan-workshop.jpg"],
    host: "Baske Artisan Collective",
    rating: 4.9,
    reviews: 31,
    ecoRating: 4,
    coordinates: { lat: 23.0504, lng: 85.2757 },
    availability: true,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get("location")
  const maxPrice = searchParams.get("maxPrice")
  const minRating = searchParams.get("minRating")

  let filteredHomestays = homestays

  if (location) {
    filteredHomestays = filteredHomestays.filter((h) => h.location.toLowerCase().includes(location.toLowerCase()))
  }

  if (maxPrice) {
    filteredHomestays = filteredHomestays.filter((h) => h.pricePerNight <= Number.parseInt(maxPrice))
  }

  if (minRating) {
    filteredHomestays = filteredHomestays.filter((h) => h.rating >= Number.parseFloat(minRating))
  }

  return NextResponse.json({ homestays: filteredHomestays })
}
