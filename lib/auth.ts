import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { userService } from "./database/user-service"
import { initializeDatabase } from "./database/mongodb"

export type UserRole = "TOURIST" | "GUIDE" | "ARTISAN" | "HOST" | "DRIVER" | "KIOSK_OP" | "ADMIN"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  verified: boolean
  avatar?: string
}

initializeDatabase().catch(console.error)

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const user = await userService.authenticateUser(credentials.email, credentials.password)

          if (!user) {
            return null
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            verified: user.isVerified,
          }
        } catch (error) {
          console.error("[v0] Authentication error:", error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.verified = (user as any).verified
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        ;(session.user as any).id = token.sub
        ;(session.user as any).role = token.role
        ;(session.user as any).verified = token.verified
      }
      return session
    },
  },
  pages: {
    signIn: "/auth/login",
    signUp: "/auth/register",
  },
  session: {
    strategy: "jwt",
  },
}

export const rolePermissions = {
  ADMIN: ["all"],
  GUIDE: ["view_bookings", "manage_tours", "view_earnings"],
  ARTISAN: ["manage_products", "view_orders", "view_earnings"],
  HOST: ["manage_homestays", "view_bookings", "view_earnings"],
  DRIVER: ["view_rides", "update_location", "view_earnings"],
  KIOSK_OP: ["process_bookings", "view_transactions"],
  TOURIST: ["book_tours", "view_bookings", "leave_reviews"],
}

export function hasPermission(userRole: UserRole, permission: string): boolean {
  const permissions = rolePermissions[userRole]
  return permissions.includes("all") || permissions.includes(permission)
}
