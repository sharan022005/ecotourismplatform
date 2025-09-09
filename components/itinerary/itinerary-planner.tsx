"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, MapPin, DollarSign, Leaf, Users, Calendar } from "lucide-react"

interface ItineraryPlannerProps {
  onRecommendationGenerated: (recommendation: any) => void
}

export function ItineraryPlanner({ onRecommendationGenerated }: ItineraryPlannerProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    duration: [3],
    budget: [15000],
    groupSize: [2],
    interests: [] as string[],
    preferences: {
      ecoFriendly: true,
      cultural: true,
      adventure: false,
      luxury: false,
      budget: true,
    },
    specialRequests: "",
  })

  const interestOptions = [
    "Wildlife & Nature",
    "Cultural Heritage",
    "Tribal Experiences",
    "Adventure Sports",
    "Photography",
    "Handicrafts & Art",
    "Spiritual Sites",
    "Local Cuisine",
    "Eco-Tourism",
    "Historical Sites",
  ]

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, interest] : prev.interests.filter((i) => i !== interest),
    }))
  }

  const handlePreferenceChange = (key: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: checked,
      },
    }))
  }

  const generateRecommendation = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          duration: formData.duration[0],
          budget: formData.budget[0],
          groupSize: formData.groupSize[0],
          interests: formData.interests,
          preferences: formData.preferences,
          specialRequests: formData.specialRequests,
        }),
      })

      const data = await response.json()
      if (data.success) {
        onRecommendationGenerated(data.recommendation)
      }
    } catch (error) {
      console.error("Failed to generate recommendation:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-green-600" />
          AI Itinerary Planner
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Duration */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Duration: {formData.duration[0]} days
          </Label>
          <Slider
            value={formData.duration}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, duration: value }))}
            max={14}
            min={1}
            step={1}
            className="w-full"
          />
        </div>

        {/* Budget */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Budget per person: ₹{formData.budget[0].toLocaleString()}
          </Label>
          <Slider
            value={formData.budget}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
            max={50000}
            min={5000}
            step={1000}
            className="w-full"
          />
        </div>

        {/* Group Size */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Group Size: {formData.groupSize[0]} people
          </Label>
          <Slider
            value={formData.groupSize}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, groupSize: value }))}
            max={10}
            min={1}
            step={1}
            className="w-full"
          />
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <Label>Interests</Label>
          <div className="grid grid-cols-2 gap-2">
            {interestOptions.map((interest) => (
              <div key={interest} className="flex items-center space-x-2">
                <Checkbox
                  id={interest}
                  checked={formData.interests.includes(interest)}
                  onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                />
                <Label htmlFor={interest} className="text-sm">
                  {interest}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-3">
          <Label>Travel Preferences</Label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(formData.preferences).map(([key, value]) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={key}
                  checked={value}
                  onCheckedChange={(checked) => handlePreferenceChange(key, checked as boolean)}
                />
                <Label htmlFor={key} className="text-sm capitalize">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Special Requests */}
        <div className="space-y-2">
          <Label htmlFor="special-requests">Special Requests</Label>
          <Textarea
            id="special-requests"
            placeholder="Any specific requirements, accessibility needs, or preferences..."
            value={formData.specialRequests}
            onChange={(e) => setFormData((prev) => ({ ...prev, specialRequests: e.target.value }))}
          />
        </div>

        <Button
          onClick={generateRecommendation}
          disabled={loading || formData.interests.length === 0}
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating AI Recommendations...
            </>
          ) : (
            <>
              <Leaf className="mr-2 h-4 w-4" />
              Generate Smart Itinerary
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
