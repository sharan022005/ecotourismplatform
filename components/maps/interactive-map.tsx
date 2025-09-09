"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Leaf, Navigation } from "lucide-react"

interface Destination {
  id: number
  name: string
  location: string
  latitude: number
  longitude: number
  rating: number
  ecoScore: number
  image: string
  description: string
  tags: string[]
  category: string
}

interface InteractiveMapProps {
  destinations: Destination[]
  selectedDestination?: Destination | null
  onDestinationSelect: (destination: Destination) => void
}

export function InteractiveMap({ destinations, selectedDestination, onDestinationSelect }: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  // Simulate map loading (in real implementation, this would be Google Maps)
  useEffect(() => {
    const timer = setTimeout(() => setMapLoaded(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  // Get user location
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Location access denied")
        },
      )
    }
  }

  return (
    <div className="relative h-[600px] w-full bg-slate-100 rounded-lg overflow-hidden">
      {!mapLoaded ? (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-sm text-muted-foreground">Loading interactive map...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50">
            {/* Simulated map with destination markers */}
            <div className="relative w-full h-full">
              {destinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                    selectedDestination?.id === destination.id ? "z-20" : "z-10"
                  }`}
                  style={{
                    left: `${20 + ((index * 15) % 60)}%`,
                    top: `${30 + ((index * 12) % 40)}%`,
                  }}
                  onClick={() => onDestinationSelect(destination)}
                >
                  <div
                    className={`relative ${
                      selectedDestination?.id === destination.id ? "scale-110" : "hover:scale-105"
                    } transition-transform`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                        destination.category === "ECO"
                          ? "bg-green-600"
                          : destination.category === "CULTURAL"
                            ? "bg-purple-600"
                            : destination.category === "ADVENTURE"
                              ? "bg-orange-600"
                              : "bg-blue-600"
                      }`}
                    >
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    {selectedDestination?.id === destination.id && (
                      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-64">
                        <Card className="p-3 shadow-lg">
                          <div className="flex items-start gap-3">
                            <img
                              src={destination.image || "/placeholder.svg"}
                              alt={destination.name}
                              className="w-16 h-16 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm truncate">{destination.name}</h4>
                              <p className="text-xs text-muted-foreground">{destination.location}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center">
                                  <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                  <span className="text-xs">{destination.rating}</span>
                                </div>
                                <Badge variant="secondary" className="text-xs">
                                  <Leaf className="w-2 h-2 mr-1" />
                                  {destination.ecoScore}%
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* User location marker */}
              {userLocation && (
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
                  style={{ left: "50%", top: "50%" }}
                >
                  <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                </div>
              )}
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button size="sm" variant="secondary" onClick={getUserLocation} className="bg-white shadow-md">
              <Navigation className="w-4 h-4" />
            </Button>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-md">
            <h4 className="text-sm font-semibold mb-2">Categories</h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <span className="text-xs">Eco Tourism</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                <span className="text-xs">Cultural</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                <span className="text-xs">Adventure</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
