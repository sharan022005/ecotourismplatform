import type { DefaultSession, DefaultUser } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: "TOURIST" | "GUIDE" | "ARTISAN" | "HOST" | "DRIVER" | "KIOSK_OP" | "ADMIN"
      verified: boolean
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    role: "TOURIST" | "GUIDE" | "ARTISAN" | "HOST" | "DRIVER" | "KIOSK_OP" | "ADMIN"
    verified: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: "TOURIST" | "GUIDE" | "ARTISAN" | "HOST" | "DRIVER" | "KIOSK_OP" | "ADMIN"
    verified: boolean
  }
}
