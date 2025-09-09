import { type NextRequest, NextResponse } from "next/server"
import { generateObject } from "ai"
import { groq } from "@ai-sdk/groq"
import { z } from "zod"

const RequestSchema = z.object({
  preferences: z.object({}).optional(),
  duration: z.number().min(1).max(30),
  budget: z.number().min(1000),
  groupSize: z.number().min(1).max(20),
  interests: z.array(z.string()).min(1),
})

const RecommendationSchema = z.object({
  itinerary: z.array(
    z.object({
      day: z.number(),
      title: z.string(),
      destinations: z.array(
        z.object({
          name: z.string(),
          type: z.enum(["cultural", "nature", "adventure", "heritage"]),
          duration: z.string(),
          description: z.string(),
          ecoRating: z.number().min(1).max(5),
          estimatedCost: z.number(),
          coordinates: z.object({
            lat: z.number(),
            lng: z.number(),
          }),
        }),
      ),
      totalCost: z.number(),
      co2Footprint: z.number(),
      transportMode: z.string(),
    }),
  ),
  summary: z.object({
    totalDays: z.number(),
    totalCost: z.number(),
    totalCo2: z.number(),
    ecoScore: z.number(),
    highlights: z.array(z.string()),
  }),
})

export async function POST(request: NextRequest) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  }

  try {
    if (!process.env.GROQ_API_KEY) {
      console.error("[v0] GROQ_API_KEY environment variable is not set")
      return NextResponse.json({ success: false, error: "AI service not configured" }, { status: 500, headers })
    }

    const body = await request.json()

    const validationResult = RequestSchema.safeParse(body)
    if (!validationResult.success) {
      console.error("[v0] Invalid request data:", validationResult.error)
      return NextResponse.json({ success: false, error: "Invalid request data" }, { status: 400, headers })
    }

    const { preferences, duration, budget, groupSize, interests } = validationResult.data

    console.log("[v0] Generating recommendations for:", { duration, budget, groupSize, interests })

    const prompt = `Create a personalized eco-cultural tourism itinerary for Jharkhand, India with the following requirements:

Duration: ${duration} days
Budget: ₹${budget} per person
Group Size: ${groupSize} people
Interests: ${interests.join(", ")}
Preferences: ${JSON.stringify(preferences)}

Focus on:
- Sustainable and eco-friendly destinations
- Cultural heritage sites and tribal experiences
- Nature conservation areas
- Local artisan workshops and markets
- Responsible tourism practices

Include specific destinations in Jharkhand like:
- Betla National Park (wildlife sanctuary)
- Hundru Falls (natural waterfall)
- Jagannath Temple Ranchi (cultural heritage)
- Tribal villages for authentic cultural experiences
- Local handicraft centers (Dokra art, Santhali jewelry)

For each destination, provide:
- Exact location with realistic coordinates in Jharkhand
- Estimated duration and cost
- Eco-rating (1-5, higher is more sustainable)
- Cultural significance and activities
- Transportation recommendations

Calculate realistic CO2 footprint based on transport modes and distances within Jharkhand.`

    const { object } = await generateObject({
      model: groq("llama-3.3-70b-versatile"),
      schema: RecommendationSchema,
      prompt,
    })

    console.log("[v0] Successfully generated recommendations")

    return NextResponse.json(
      {
        success: true,
        recommendation: object,
      },
      { headers },
    )
  } catch (error) {
    console.error("[v0] Recommendation error:", error)

    let errorMessage = "Failed to generate recommendations"
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        errorMessage = "AI service authentication failed"
      } else if (error.message.includes("rate limit")) {
        errorMessage = "Service temporarily unavailable, please try again"
      }
    }

    return NextResponse.json({ success: false, error: errorMessage }, { status: 500, headers })
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  })
}
