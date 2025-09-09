"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Star, Leaf, Users, Filter, Search, Map, Grid3X3, Calculator } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { InteractiveMap } from "@/components/maps/interactive-map"
import { AdvancedFilters } from "@/components/search/advanced-filters"
import { CO2Calculator } from "@/components/search/co2-calculator"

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
  carbonFootprint: number
  entryFee: number
  district: string
}

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [showCalculator, setShowCalculator] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid")

  const [filters, setFilters] = useState({
    categories: [] as string[],
    districts: [] as string[],
    priceRange: [0, 500] as [number, number],
    ecoRating: [0] as [number],
    userRating: [0] as [number],
    accessibility: [] as string[],
    groupSize: "",
  })

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Betla National Park",
      location: "Latehar District",
      latitude: 23.8833,
      longitude: 84.1833,
      rating: 4.8,
      ecoScore: 95,
      image: "/betla-national-park-wildlife-sanctuary.jpg",
      description: "Rich biodiversity with tigers, elephants, and diverse flora",
      tags: ["Wildlife", "Nature", "Photography"],
      category: "ECO",
      carbonFootprint: 2.5,
      entryFee: 50,
      district: "Latehar",
    },
    {
      id: 2,
      name: "Hundru Falls",
      location: "Ranchi",
      latitude: 23.4333,
      longitude: 85.5833,
      rating: 4.6,
      ecoScore: 88,
      image: "/hundru-falls-waterfall-jharkhand.jpg",
      description: "Spectacular 98-meter waterfall surrounded by lush greenery",
      tags: ["Waterfall", "Trekking", "Adventure"],
      category: "ADVENTURE",
      carbonFootprint: 1.8,
      entryFee: 20,
      district: "Ranchi",
    },
    {
      id: 3,
      name: "Jagannath Temple",
      location: "Ranchi",
      latitude: 23.3441,
      longitude: 85.3096,
      rating: 4.7,
      ecoScore: 82,
      image: "/jagannath-temple-ranchi-cultural-heritage.jpg",
      description: "Ancient temple showcasing traditional Jharkhand architecture",
      tags: ["Cultural", "Heritage", "Spiritual"],
      category: "CULTURAL",
      carbonFootprint: 1.2,
      entryFee: 0,
      district: "Ranchi",
    },
  ]

  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = filters.categories.length === 0 || filters.categories.includes(destination.category)
    const matchesDistrict = filters.districts.length === 0 || filters.districts.includes(destination.district)
    const matchesPrice = destination.entryFee >= filters.priceRange[0] && destination.entryFee <= filters.priceRange[1]
    const matchesEcoRating = destination.ecoScore >= filters.ecoRating[0]
    const matchesUserRating = destination.rating >= filters.userRating[0]

    return matchesSearch && matchesCategory && matchesDistrict && matchesPrice && matchesEcoRating && matchesUserRating
  })

  const handleApplyFilters = () => {
    setShowFilters(false)
  }

  const handleClearFilters = () => {
    setFilters({
      categories: [],
      districts: [],
      priceRange: [0, 500],
      ecoRating: [0],
      userRating: [0],
      accessibility: [],
      groupSize: "",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h1 className="text-3xl font-bold mb-4 md:mb-0">Explore Destinations</h1>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="w-4 h-4 mr-2" />
                Grid
              </Button>
              <Button variant={viewMode === "map" ? "default" : "outline"} size="sm" onClick={() => setViewMode("map")}>
                <Map className="w-4 h-4 mr-2" />
                Map
              </Button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search destinations, locations, or activities..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowFilters(true)}>
                <Filter className="w-4 h-4 mr-2" />
                Advanced Filters
              </Button>
              <Button variant="outline" onClick={() => setShowCalculator(!showCalculator)}>
                <Calculator className="w-4 h-4 mr-2" />
                CO2 Calculator
              </Button>
            </div>
          </div>

          {(filters.categories.length > 0 || filters.districts.length > 0) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.categories.map((category) => (
                <Badge
                  key={category}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => {
                    setFilters({ ...filters, categories: filters.categories.filter((c) => c !== category) })
                  }}
                >
                  {category} ×
                </Badge>
              ))}
              {filters.districts.map((district) => (
                <Badge
                  key={district}
                  variant="outline"
                  className="cursor-pointer"
                  onClick={() => {
                    setFilters({ ...filters, districts: filters.districts.filter((d) => d !== district) })
                  }}
                >
                  {district} ×
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {showCalculator && (
            <div className="lg:col-span-1">
              <CO2Calculator
                destination={
                  selectedDestination
                    ? {
                        name: selectedDestination.name,
                        carbonFootprint: selectedDestination.carbonFootprint,
                        location: selectedDestination.location,
                      }
                    : undefined
                }
              />
            </div>
          )}

          <div className={showCalculator ? "lg:col-span-3" : "lg:col-span-4"}>
            {viewMode === "map" ? (
              <InteractiveMap
                destinations={filteredDestinations}
                selectedDestination={selectedDestination}
                onDestinationSelect={setSelectedDestination}
              />
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDestinations.map((destination) => (
                  <Card
                    key={destination.id}
                    className={`overflow-hidden hover:shadow-lg transition-all cursor-pointer ${
                      selectedDestination?.id === destination.id ? "ring-2 ring-green-600" : ""
                    }`}
                    onClick={() => setSelectedDestination(destination)}
                  >
                    <div className="aspect-video relative">
                      <img
                        src={destination.image || "/placeholder.svg"}
                        alt={destination.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-green-600 text-white">
                          <Leaf className="w-3 h-3 mr-1" />
                          {destination.ecoScore}% Eco
                        </Badge>
                      </div>
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary">₹{destination.entryFee}</Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{destination.name}</CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <MapPin className="w-4 h-4 mr-1" />
                            {destination.location}
                          </CardDescription>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-1" />
                          <span className="text-sm font-medium">{destination.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{destination.description}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {destination.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className="text-xs">
                          <Leaf className="w-3 h-3 mr-1" />
                          {destination.carbonFootprint} kg CO2
                        </Badge>
                        <span className="text-xs text-muted-foreground">{destination.district}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <Users className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            <div className="text-center mt-8">
              <p className="text-sm text-muted-foreground mb-4">
                Showing {filteredDestinations.length} of {destinations.length} destinations
              </p>
              {filteredDestinations.length < destinations.length && (
                <Button variant="outline">Load More Destinations</Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <AdvancedFilters
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      <Footer />
    </div>
  )
}
