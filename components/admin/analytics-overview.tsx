"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, DollarSign, Calendar, Leaf } from "lucide-react"

interface OverviewProps {
  data: {
    totalVisitors: number
    totalRevenue: number
    activeBookings: number
    carbonSaved: number
    growthRate: number
  }
}

export function AnalyticsOverview({ data }: OverviewProps) {
  const metrics = [
    {
      title: "Total Visitors",
      value: data.totalVisitors.toLocaleString(),
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      change: data.growthRate,
      changeType: data.growthRate > 0 ? "increase" : "decrease",
    },
    {
      title: "Total Revenue",
      value: `₹${(data.totalRevenue / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
      change: 8.2,
      changeType: "increase",
    },
    {
      title: "Active Bookings",
      value: data.activeBookings.toString(),
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      change: 15.3,
      changeType: "increase",
    },
    {
      title: "Carbon Saved",
      value: `${data.carbonSaved} kg`,
      icon: Leaf,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      change: 22.1,
      changeType: "increase",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <div className={`p-2 rounded-full ${metric.bgColor}`}>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <div className="flex items-center mt-2">
              {metric.changeType === "increase" ? (
                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
              )}
              <Badge variant={metric.changeType === "increase" ? "default" : "destructive"} className="text-xs">
                {metric.change > 0 ? "+" : ""}
                {metric.change}%
              </Badge>
              <span className="text-xs text-muted-foreground ml-2">vs last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
