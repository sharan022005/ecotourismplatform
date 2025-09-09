"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { AnalyticsOverview } from "@/components/admin/analytics-overview"
import { VisitorTrendsChart } from "@/components/admin/charts/visitor-trends-chart"
import { DestinationRankings } from "@/components/admin/charts/destination-rankings"
import { SustainabilityMetrics } from "@/components/admin/charts/sustainability-metrics"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Download, BarChart3, MapPin } from "lucide-react"

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Redirect if not admin
  useEffect(() => {
    if (status === "loading") return
    if (!session || session.user.role !== "ADMIN") {
      redirect("/auth/login")
    }
  }, [session, status])

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/analytics")
      const data = await response.json()
      if (data.success) {
        setAnalyticsData(data.data)
        setLastUpdated(new Date())
      }
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportData = () => {
    // Mock export functionality
    console.log("[v0] Export analytics data")
    alert("Analytics data export functionality would generate CSV/PDF reports")
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p>Failed to load analytics data</p>
          <Button onClick={fetchAnalytics} className="mt-4">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <BarChart3 className="h-8 w-8 text-blue-600" />
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Tourism analytics and platform management for Jharkhand</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Last updated</div>
                <div className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</div>
              </div>
              <Button variant="outline" onClick={fetchAnalytics}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button onClick={exportData}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Overview Metrics */}
        <AnalyticsOverview data={analyticsData.overview} />

        {/* Visitor Trends */}
        <VisitorTrendsChart data={analyticsData.visitorTrends} />

        {/* Destination Rankings and Transport Usage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DestinationRankings data={analyticsData.topDestinations} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-green-600" />
                Transport Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.transportUsage.map((transport: any, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{transport.mode}</div>
                      <div className="text-sm text-muted-foreground">{transport.emissions} kg CO₂/trip</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{transport.usage}%</div>
                      <Badge variant={transport.emissions === 0 ? "default" : "secondary"} className="text-xs">
                        {transport.emissions === 0 ? "Zero Emission" : "Low Carbon"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.revenueByCategory.map((category: any, index: number) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{category.category}</span>
                      <span className="font-semibold">₹{(category.amount / 100000).toFixed(1)}L</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${category.percentage}%` }}></div>
                    </div>
                    <div className="text-sm text-muted-foreground">{category.percentage}% of total revenue</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Visitor Demographics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-3">Age Groups</h4>
                  <div className="space-y-2">
                    {analyticsData.userDemographics.ageGroups.map((group: any, index: number) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm">{group.range}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-purple-600 h-2 rounded-full"
                              style={{ width: `${group.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium w-12">{group.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sustainability Metrics */}
        <SustainabilityMetrics data={analyticsData.sustainabilityMetrics} />
      </div>
    </div>
  )
}
