"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, MapPin, Users, Leaf, Calendar } from "lucide-react"
import Image from "next/image"

export default function HomestaysPage() {
  const [homestays, setHomestays] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchLocation, setSearchLocation] = useState("")

  useEffect(() => {
    fetchHomestays()
  }, [searchLocation])

  const fetchHomestays = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchLocation) params.append("location", searchLocation)

      const response = await fetch(`/api/homestays?${params}`)
      const data = await response.json()
      setHomestays(data.homestays)
    } catch (error) {
      console.error("Failed to fetch homestays:", error)
    } finally {
      setLoading(false)
    }
  }

  const bookHomestay = (homestayId: string) => {
    // Navigate to booking page or show booking modal
    console.log("[v0] Book homestay:", homestayId)
    alert("Booking functionality would open booking form for this homestay")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Authentic Homestays</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience genuine Jharkhand culture by staying with local families and communities
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Input
              placeholder="Search by location..."
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="text-center"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg p-6 animate-pulse">
                <div className="bg-gray-200 h-48 rounded mb-4"></div>
                <div className="bg-gray-200 h-6 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 rounded mb-4"></div>
                <div className="bg-gray-200 h-10 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homestays.map((homestay: any) => (
              <Card key={homestay.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={homestay.images[0] || "/placeholder.svg"}
                    alt={homestay.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-100 text-green-800">
                      <Leaf className="h-3 w-3 mr-1" />
                      Eco {homestay.ecoRating}/5
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{homestay.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3 text-gray-500" />
                        <span className="text-sm text-gray-600">{homestay.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold">₹{homestay.pricePerNight}</div>
                      <div className="text-sm text-gray-500">per night</div>
                    </div>
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{homestay.description}</p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>Up to {homestay.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{homestay.rating}</span>
                      <span className="text-gray-500">({homestay.reviews})</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Host: {homestay.host}</div>
                    <div className="flex flex-wrap gap-1">
                      {homestay.amenities.slice(0, 3).map((amenity: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                      {homestay.amenities.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{homestay.amenities.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button
                    onClick={() => bookHomestay(homestay.id)}
                    className="w-full"
                    disabled={!homestay.availability}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    {homestay.availability ? "Book Now" : "Not Available"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
