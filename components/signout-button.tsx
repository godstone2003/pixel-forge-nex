"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

interface SignoutButtonProps {
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
}

export function SignoutButton({ className, variant = "ghost" }: SignoutButtonProps) {
  const router = useRouter()

  const handleSignout = async () => {
    try {
      console.log("Initiating signout...")
      const response = await fetch("/api/auth/signout", {
        method: "POST",
        credentials: "include",
      })

      console.log("Signout response:", response.status)

      // Redirect to signin page regardless of response
      router.push("/auth/signin")
      router.refresh()
    } catch (error) {
      console.error("Signout error:", error)
      // Still redirect to signin on error
      router.push("/auth/signin")
      router.refresh()
    }
  }

  return (
    <Button variant={variant} onClick={handleSignout} className={className}>
      Sign Out
    </Button>
  )
}
