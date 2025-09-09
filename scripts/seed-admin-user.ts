import { userService } from "../lib/database/user-service"

async function seedAdminUser() {
  try {
    console.log("[v0] Creating initial admin user...")

    const adminUser = await userService.createUser({
      email: "admin@ecojharkhand.com",
      password: "admin123",
      name: "Admin User",
      role: "ADMIN",
      phone: "+91-9876543210",
    })

    console.log("[v0] Admin user created successfully:", {
      id: adminUser.id,
      email: adminUser.email,
      name: adminUser.name,
      role: adminUser.role,
    })

    // Create sample users for each role
    const sampleUsers = [
      { email: "tourist@example.com", name: "John Tourist", role: "TOURIST" as const },
      { email: "guide@example.com", name: "Priya Guide", role: "GUIDE" as const },
      { email: "artisan@example.com", name: "Ravi Artisan", role: "ARTISAN" as const },
      { email: "host@example.com", name: "Sunita Host", role: "HOST" as const },
      { email: "driver@example.com", name: "Amit Driver", role: "DRIVER" as const },
      { email: "kiosk@example.com", name: "Kiosk Operator", role: "KIOSK_OP" as const },
    ]

    for (const userData of sampleUsers) {
      try {
        const user = await userService.createUser({
          ...userData,
          password: "password123",
        })
        console.log(`[v0] Created ${userData.role} user:`, user.email)
      } catch (error: any) {
        if (error.message.includes("already exists")) {
          console.log(`[v0] ${userData.role} user already exists:`, userData.email)
        } else {
          console.error(`[v0] Error creating ${userData.role} user:`, error.message)
        }
      }
    }

    console.log("[v0] Database seeding completed!")
  } catch (error: any) {
    if (error.message.includes("already exists")) {
      console.log("[v0] Admin user already exists")
    } else {
      console.error("[v0] Error seeding admin user:", error.message)
    }
  }
}

// Run the seeding function
seedAdminUser()
  .then(() => {
    console.log("[v0] Seeding process finished")
    process.exit(0)
  })
  .catch((error) => {
    console.error("[v0] Seeding failed:", error)
    process.exit(1)
  })
