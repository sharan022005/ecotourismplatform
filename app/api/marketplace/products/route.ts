import { type NextRequest, NextResponse } from "next/server"

// Mock product data - in real app, this would come from database
const products = [
  {
    id: "1",
    name: "Handwoven Santhali Shawl",
    description: "Traditional handwoven shawl made by Santhali artisans using organic cotton and natural dyes.",
    price: 2500,
    category: "handicrafts",
    artisan: "Sita Murmu",
    location: "Dumka District",
    images: ["/santhali-tribal-silver-jewelry.jpg"],
    inStock: 15,
    ecoRating: 5,
    culturalSignificance: "Traditional Santhali weaving technique passed down through generations",
    reviews: [
      { id: "1", user: "Priya S.", rating: 5, comment: "Beautiful craftsmanship and authentic design!" },
      { id: "2", user: "Raj K.", rating: 4, comment: "Great quality, supports local artisans." },
    ],
  },
  {
    id: "2",
    name: "Dokra Horse Figurine",
    description: "Authentic Dokra brass figurine crafted using the ancient lost-wax casting technique.",
    price: 1800,
    category: "handicrafts",
    artisan: "Ram Baske",
    location: "Khunti District",
    images: ["/dokra-horse-brass-figurine.jpg"],
    inStock: 8,
    ecoRating: 4,
    culturalSignificance: "Ancient Dokra art form dating back 4000 years",
    reviews: [{ id: "3", user: "Maya D.", rating: 5, comment: "Exquisite traditional art piece!" }],
  },
  {
    id: "3",
    name: "Organic Honey from Betla",
    description: "Pure wildflower honey harvested sustainably from Betla National Park region.",
    price: 450,
    category: "food",
    artisan: "Betla Honey Collective",
    location: "Latehar District",
    images: ["/organic-honey-jar.jpg"],
    inStock: 25,
    ecoRating: 5,
    culturalSignificance: "Traditional beekeeping practices supporting forest conservation",
    reviews: [{ id: "4", user: "Ankit M.", rating: 5, comment: "Pure and delicious, great for health!" }],
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")

  let filteredProducts = products

  if (category && category !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.category === category)
  }

  if (search) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()),
    )
  }

  if (minPrice) {
    filteredProducts = filteredProducts.filter((p) => p.price >= Number.parseInt(minPrice))
  }

  if (maxPrice) {
    filteredProducts = filteredProducts.filter((p) => p.price <= Number.parseInt(maxPrice))
  }

  return NextResponse.json({ products: filteredProducts })
}
