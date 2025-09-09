"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Leaf, Car, Plane, Train, Calculator } from "lucide-react"

interface CO2CalculatorProps {
  destination?: {
    name: string
    carbonFootprint: number
    location: string
  }
}

export function CO2Calculator({ destination }: CO2CalculatorProps) {
  const [transport, setTransport] = useState("")
  const [distance, setDistance] = useState("")
  const [groupSize, setGroupSize] = useState("1")
  const [totalEmissions, setTotalEmissions] = useState(0)

  // CO2 emission factors (kg CO2 per km per person)
  const emissionFactors = {
    car: 0.21,
    bus: 0.08,
    train: 0.04,
    plane: 0.25,
    bike: 0,
    walk: 0,
  }

  const transportOptions = [
    { value: "car", label: "Private Car", icon: Car, factor: 0.21 },
    { value: "bus", label: "Bus", icon: Car, factor: 0.08 },
    { value: "train", label: "Train", icon: Train, factor: 0.04 },
    { value: "plane", label: "Flight", icon: Plane, factor: 0.25 },
    { value: "bike", label: "Bicycle", icon: Car, factor: 0 },
    { value: "walk", label: "Walking", icon: Car, factor: 0 },
  ]

  useEffect(() => {
    if (transport && distance && groupSize) {
      const transportEmission =
        emissionFactors[transport as keyof typeof emissionFactors] *
        Number.parseFloat(distance) *
        Number.parseInt(groupSize) *
        2 // Round trip
      const destinationEmission = destination ? destination.carbonFootprint * Number.parseInt(groupSize) : 0
      setTotalEmissions(transportEmission + destinationEmission)
    }
  }, [transport, distance, groupSize, destination])

  const getEmissionLevel = (emissions: number) => {
    if (emissions < 10) return { level: "Low", color: "bg-green-600", textColor: "text-green-600" }
    if (emissions < 50) return { level: "Medium", color: "bg-yellow-600", textColor: "text-yellow-600" }
    return { level: "High", color: "bg-red-600", textColor: "text-red-600" }
  }

  const emissionLevel = getEmissionLevel(totalEmissions)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          CO2 Footprint Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {destination && (
          <div className="p-3 bg-muted rounded-lg">
            <h4 className="font-semibold text-sm mb-1">{destination.name}</h4>
            <p className="text-xs text-muted-foreground mb-2">{destination.location}</p>
            <Badge variant="secondary" className="text-xs">
              <Leaf className="w-3 h-3 mr-1" />
              {destination.carbonFootprint} kg CO2 per person
            </Badge>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="transport" className="text-sm font-medium">
              Transport Mode
            </Label>
            <Select value={transport} onValueChange={setTransport}>
              <SelectTrigger>
                <SelectValue placeholder="Select transport" />
              </SelectTrigger>
              <SelectContent>
                {transportOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <option.icon className="w-4 h-4" />
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="distance" className="text-sm font-medium">
              Distance (km)
            </Label>
            <Input
              id="distance"
              type="number"
              placeholder="Enter distance"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="groupSize" className="text-sm font-medium">
            Group Size
          </Label>
          <Select value={groupSize} onValueChange={setGroupSize}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size} {size === 1 ? "person" : "people"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {totalEmissions > 0 && (
          <div className="p-4 border rounded-lg bg-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Total CO2 Emissions</span>
              <Badge className={emissionLevel.color}>{emissionLevel.level}</Badge>
            </div>
            <div className="text-2xl font-bold mb-2">{totalEmissions.toFixed(1)} kg CO2</div>
            <div className="text-xs text-muted-foreground space-y-1">
              <div>
                • Transport:{" "}
                {(
                  (emissionFactors[transport as keyof typeof emissionFactors] || 0) *
                  Number.parseFloat(distance || "0") *
                  Number.parseInt(groupSize) *
                  2
                ).toFixed(1)}{" "}
                kg
              </div>
              {destination && (
                <div>• Destination: {(destination.carbonFootprint * Number.parseInt(groupSize)).toFixed(1)} kg</div>
              )}
            </div>

            <div className="mt-3 p-2 bg-green-50 rounded text-xs">
              <strong>💡 Offset Suggestion:</strong> Plant {Math.ceil(totalEmissions / 22)} trees to offset this trip
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
