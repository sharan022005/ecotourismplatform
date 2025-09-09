"use client"

import { useState } from "react"
import { ItineraryPlanner } from "@/components/itinerary/itinerary-planner"
import { ItineraryDisplay } from "@/components/itinerary/itinerary-display"

export default function ItineraryPage() {
  const [recommendation, setRecommendation] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered Itinerary Planner</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create personalized, sustainable travel experiences in Jharkhand with our intelligent recommendation system
          </p>
        </div>

        {!recommendation ? (
          <ItineraryPlanner onRecommendationGenerated={setRecommendation} />
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <button onClick={() => setRecommendation(null)} className="text-blue-600 hover:text-blue-800 underline">
                ← Create New Itinerary
              </button>
            </div>
            <ItineraryDisplay recommendation={recommendation} />
          </div>
        )}
      </div>
    </div>
  )
}
