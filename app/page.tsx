import { redirect } from "next/navigation"
import { getSession } from "@/lib/server-auth"
import { DatabaseError } from "@/components/database-error"

export default async function HomePage() {
  // Check if database is available
  if (!process.env.DATABASE_URL) {
    return <DatabaseError />
  }

  // Try to get session, but handle errors gracefully
  let session = null
  try {
    session = await getSession()
  } catch (error) {
    console.error("Session check error:", error)
    // If session check fails, redirect to signin
    redirect("/auth/signin")
  }

  if (session) {
    redirect("/dashboard")
  } else {
    redirect("/auth/signin")
  }
}
