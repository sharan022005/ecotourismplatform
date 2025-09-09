"use client"

import { useSession } from "next-auth/react"
import type { UserRole } from "@/lib/auth"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield } from "lucide-react"

interface RoleGuardProps {
  children: ReactNode
  allowedRoles: UserRole[]
  fallback?: ReactNode
}

export function RoleGuard({ children, allowedRoles, fallback }: RoleGuardProps) {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div>Loading...</div>
  }

  if (!session) {
    return (
      fallback || (
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>You must be logged in to access this content.</AlertDescription>
        </Alert>
      )
    )
  }

  const userRole = (session.user as any)?.role as UserRole
  if (!allowedRoles.includes(userRole) && userRole !== "ADMIN") {
    return (
      fallback || (
        <Alert variant="destructive">
          <Shield className="h-4 w-4" />
          <AlertDescription>You don't have permission to access this content.</AlertDescription>
        </Alert>
      )
    )
  }

  return <>{children}</>
}
