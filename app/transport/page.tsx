"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Leaf, Users, Navigation } from "lucide-react"

export default function TransportPage() {
  const [transportOptions, setTransportOptions] = useState([
    {
      id: "1",
      type: "Eco Bus",
      route: "Ranchi → Betla National Park",
      departure: "08:00 AM",
      arrival: "11:30 AM",
      duration: "3h 30m",
      price: 150,
      co2Emission: 2.1,
      capacity: 45,
      available: 12,
      amenities: ["AC", "WiFi", "Charging Points"],
      ecoRating: 5,
    },
    {
      id: "2",
      type: "Shared Taxi",
      route: "Ranchi → Hundru Falls",
      departure: "09:00 AM",
      arrival: "10:15 AM",
      duration: "1h 15m",
      price: 200,
      co2Emission: 4.5,
      capacity: 6,
      available: 2,
      amenities: ["AC", "Music System"],
      ecoRating: 3,
    },
    {
      id: "3",
      type: "Bicycle Tour",
      route: "Ranchi City Heritage Trail",
      departure: "07:00 AM",
      arrival: "12:00 PM",
      duration: "5h",
      price: 300,
      co2Emission: 0,
      capacity: 15,
      available: 8,
      amenities: ["Guide", "Safety Gear", "Refreshments"],
      ecoRating: 5,
    },
  ])

  const bookTransport = (transportId: string) => {
    console.log("[v0] Book transport:", transportId)
    alert("Transport booking functionality would open booking form")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Smart Transport</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Eco-friendly transportation options with real-time tracking and carbon footprint monitoring
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transportOptions.map((transport) => (
            <Card key={transport.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="h-5 w-5 text-blue-600" />
                    {transport.type}
                  </div>
                  <Badge variant={transport.ecoRating === 5 ? "default" : "secondary"}>
                    <Leaf className="h-3 w-3 mr-1" />
                    Eco {transport.ecoRating}/5
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">{transport.route}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-500">Departure</div>
                      <div className="font-medium">{transport.departure}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Arrival</div>
                      <div className="font-medium">{transport.arrival}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span>{transport.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                    <span>{transport.co2Emission} kg CO₂</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">
                      {transport.available}/{transport.capacity} seats
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">₹{transport.price}</div>
                    <div className="text-sm text-gray-500">per person</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Amenities:</div>
                  <div className="flex flex-wrap gap-1">
                    {transport.amenities.map((amenity, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => bookTransport(transport.id)}
                  className="w-full"
                  disabled={transport.available === 0}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  {transport.available === 0 ? "Fully Booked" : "Book Now"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
