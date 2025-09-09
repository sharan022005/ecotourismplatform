import { type NextRequest, NextResponse } from "next/server"

// Mock analytics data - in real app, this would come from database
const generateAnalyticsData = () => {
  const currentDate = new Date()
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(currentDate)
    date.setDate(date.getDate() - (29 - i))
    return date.toISOString().split("T")[0]
  })

  return {
    overview: {
      totalVisitors: 15420,
      totalRevenue: 2847500,
      activeBookings: 234,
      carbonSaved: 1250.5,
      growthRate: 12.5,
    },
    visitorTrends: last30Days.map((date) => ({
      date,
      visitors: Math.floor(Math.random() * 200) + 300,
      bookings: Math.floor(Math.random() * 50) + 20,
      revenue: Math.floor(Math.random() * 50000) + 25000,
    })),
    topDestinations: [
      { name: "Betla National Park", visitors: 3420, revenue: 684000, rating: 4.8 },
      { name: "Hundru Falls", visitors: 2890, revenue: 578000, rating: 4.6 },
      { name: "Jagannath Temple Ranchi", visitors: 2156, revenue: 431200, rating: 4.7 },
      { name: "Tribal Heritage Village", visitors: 1876, revenue: 375200, rating: 4.9 },
      { name: "Dokra Art Center", visitors: 1654, revenue: 330800, rating: 4.5 },
    ],
    transportUsage: [
      { mode: "Eco Bus", usage: 45, emissions: 2.1 },
      { mode: "Shared Taxi", usage: 30, emissions: 4.5 },
      { mode: "Bicycle", usage: 15, emissions: 0 },
      { mode: "Walking Tours", usage: 10, emissions: 0 },
    ],
    revenueByCategory: [
      { category: "Homestays", amount: 1250000, percentage: 44 },
      { category: "Handicrafts", amount: 680000, percentage: 24 },
      { category: "Tours & Activities", amount: 567500, percentage: 20 },
      { category: "Food & Dining", amount: 350000, percentage: 12 },
    ],
    userDemographics: {
      ageGroups: [
        { range: "18-25", count: 3420, percentage: 22 },
        { range: "26-35", count: 4630, percentage: 30 },
        { range: "36-45", count: 3850, percentage: 25 },
        { range: "46-55", count: 2310, percentage: 15 },
        { range: "55+", count: 1210, percentage: 8 },
      ],
      locations: [
        { state: "West Bengal", visitors: 4200, percentage: 27 },
        { state: "Bihar", visitors: 3100, percentage: 20 },
        { state: "Odisha", visitors: 2800, percentage: 18 },
        { state: "Delhi", visitors: 2300, percentage: 15 },
        { state: "Others", visitors: 3020, percentage: 20 },
      ],
    },
    sustainabilityMetrics: {
      carbonFootprintReduced: 1250.5,
      localJobsCreated: 156,
      artisansSupported: 89,
      treesPlanted: 2340,
      wasteReduced: 450.2,
    },
  }
}

export async function GET(request: NextRequest) {
  try {
    // In real app, verify admin role from session/token
    const analyticsData = generateAnalyticsData()

    return NextResponse.json({
      success: true,
      data: analyticsData,
    })
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch analytics" }, { status: 500 })
  }
}
