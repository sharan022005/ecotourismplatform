"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Leaf, Users, Briefcase, TreePine, Trash2 } from "lucide-react"

interface SustainabilityMetricsProps {
  data: {
    carbonFootprintReduced: number
    localJobsCreated: number
    artisansSupported: number
    treesPlanted: number
    wasteReduced: number
  }
}

export function SustainabilityMetrics({ data }: SustainabilityMetricsProps) {
  const metrics = [
    {
      title: "Carbon Footprint Reduced",
      value: `${data.carbonFootprintReduced} kg`,
      target: 2000,
      current: data.carbonFootprintReduced,
      icon: Leaf,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Local Jobs Created",
      value: data.localJobsCreated.toString(),
      target: 200,
      current: data.localJobsCreated,
      icon: Briefcase,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Artisans Supported",
      value: data.artisansSupported.toString(),
      target: 150,
      current: data.artisansSupported,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Trees Planted",
      value: data.treesPlanted.toLocaleString(),
      target: 3000,
      current: data.treesPlanted,
      icon: TreePine,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Waste Reduced",
      value: `${data.wasteReduced} kg`,
      target: 600,
      current: data.wasteReduced,
      icon: Trash2,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-green-600" />
          Sustainability Impact
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-full ${metric.bgColor}`}>
                    <metric.icon className={`h-4 w-4 ${metric.color}`} />
                  </div>
                  <div>
                    <div className="font-semibold">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.title}</div>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Progress</span>
                  <span>{Math.round((metric.current / metric.target) * 100)}%</span>
                </div>
                <Progress value={(metric.current / metric.target) * 100} className="h-2" />
                <div className="text-xs text-muted-foreground">Target: {metric.target.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
