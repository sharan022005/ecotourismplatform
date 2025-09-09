"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, DollarSign, TrendingUp } from "lucide-react"

interface DestinationRankingsProps {
  data: Array<{
    name: string
    visitors: number
    revenue: number
    rating: number
  }>
}

export function DestinationRankings({ data }: DestinationRankingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          Top Performing Destinations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((destination, index) => (
            <div key={destination.name} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold">{destination.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-sm">{destination.rating}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Rank #{index + 1}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="flex items-center gap-1 text-blue-600">
                      <Users className="h-3 w-3" />
                      <span className="text-sm font-semibold">{destination.visitors.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">visitors</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 text-green-600">
                      <DollarSign className="h-3 w-3" />
                      <span className="text-sm font-semibold">₹{(destination.revenue / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="text-xs text-muted-foreground">revenue</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
