import { type NextRequest, NextResponse } from "next/server"
import { userService } from "@/lib/database/user-service"
import type { UserRole } from "@/lib/database/models"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, role, phone } = body

    // Validate required fields
    if (!email || !password || !name || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate role
    const validRoles: UserRole[] = ["TOURIST", "GUIDE", "ARTISAN", "HOST", "DRIVER", "KIOSK_OP", "ADMIN"]
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // Create user in MongoDB
    const user = await userService.createUser({
      email,
      password,
      name,
      role,
      phone,
    })

    console.log("[v0] User created successfully:", user.email)

    return NextResponse.json({
      message: "User created successfully",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error: any) {
    console.error("[v0] Registration error:", error)

    if (error.message === "User already exists with this email") {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 409 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
