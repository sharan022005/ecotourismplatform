"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Share2, MapPin, Clock, DollarSign, Leaf, Star, Calendar, TreePine, Car } from "lucide-react"

interface ItineraryDisplayProps {
  recommendation: any
}

export function ItineraryDisplay({ recommendation }: ItineraryDisplayProps) {
  const [shareUrl, setShareUrl] = useState("")

  const generatePDF = async () => {
    // Simulate PDF generation
    const element = document.getElementById("itinerary-content")
    if (element) {
      // In a real implementation, you'd use a library like jsPDF or Puppeteer
      console.log("[v0] PDF generation would happen here")
      alert("PDF download feature would be implemented with jsPDF library")
    }
  }

  const shareItinerary = async () => {
    // Generate shareable link
    const shareId = Math.random().toString(36).substring(7)
    const url = `${window.location.origin}/itinerary/shared/${shareId}`
    setShareUrl(url)

    if (navigator.share) {
      await navigator.share({
        title: "My Jharkhand Eco-Tourism Itinerary",
        text: "Check out my AI-generated sustainable travel plan for Jharkhand!",
        url: url,
      })
    } else {
      navigator.clipboard.writeText(url)
      alert("Share link copied to clipboard!")
    }
  }

  if (!recommendation) return null

  const { itinerary, summary } = recommendation

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <TreePine className="h-5 w-5 text-green-600" />
              Your Eco-Cultural Itinerary
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={generatePDF}>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={shareItinerary}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <Calendar className="h-5 w-5 mx-auto mb-1 text-blue-600" />
              <div className="text-2xl font-bold">{summary.totalDays}</div>
              <div className="text-sm text-muted-foreground">Days</div>
            </div>
            <div className="text-center">
              <DollarSign className="h-5 w-5 mx-auto mb-1 text-green-600" />
              <div className="text-2xl font-bold">₹{summary.totalCost.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Cost</div>
            </div>
            <div className="text-center">
              <Leaf className="h-5 w-5 mx-auto mb-1 text-emerald-600" />
              <div className="text-2xl font-bold">{summary.totalCo2.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">kg CO₂</div>
            </div>
            <div className="text-center">
              <Star className="h-5 w-5 mx-auto mb-1 text-yellow-600" />
              <div className="text-2xl font-bold">{summary.ecoScore}/5</div>
              <div className="text-sm text-muted-foreground">Eco Score</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Trip Highlights:</h4>
            <div className="flex flex-wrap gap-2">
              {summary.highlights.map((highlight, index) => (
                <Badge key={index} variant="secondary">
                  {highlight}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Itinerary Details */}
      <div id="itinerary-content" className="space-y-4">
        {itinerary.map((day: any, dayIndex: number) => (
          <Card key={dayIndex}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Day {day.day}: {day.title}
              </CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />₹{day.totalCost.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Leaf className="h-4 w-4" />
                  {day.co2Footprint.toFixed(1)} kg CO₂
                </span>
                <span className="flex items-center gap-1">
                  <Car className="h-4 w-4" />
                  {day.transportMode}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {day.destinations.map((destination: any, destIndex: number) => (
                  <div key={destIndex} className="border-l-2 border-green-200 pl-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-green-600" />
                          {destination.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant={
                              destination.type === "cultural"
                                ? "default"
                                : destination.type === "nature"
                                  ? "secondary"
                                  : destination.type === "adventure"
                                    ? "destructive"
                                    : "outline"
                            }
                          >
                            {destination.type}
                          </Badge>
                          <div className="flex items-center gap-1">
                            {[...Array(destination.ecoRating)].map((_, i) => (
                              <Leaf key={i} className="h-3 w-3 text-green-500 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {destination.duration}
                        </div>
                        <div className="font-semibold">₹{destination.estimatedCost}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{destination.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {shareUrl && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="h-4 w-4 text-green-600" />
              <span className="font-semibold text-green-800">Shareable Link Generated</span>
            </div>
            <div className="bg-white p-2 rounded border text-sm font-mono break-all">{shareUrl}</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
