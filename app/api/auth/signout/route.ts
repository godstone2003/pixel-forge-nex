import { NextResponse } from "next/server"
import { deleteSession } from "@/lib/server-auth"

export async function POST() {
  try {
    //console.log("Signout request received")
    await deleteSession()
    //console.log("Session deleted successfully")

    // Create a redirect response to the signin page
    const response = NextResponse.redirect(new URL("/auth/signin", process.env.NEXTAUTH_URL || "http://localhost:3000"))

    // Clear the session cookie
    response.cookies.delete("session")

    return response
  } catch (error) {
    console.error("Sign out error:", error)
    // Even if there's an error, redirect to signin
    const response = NextResponse.redirect(new URL("/auth/signin", process.env.NEXTAUTH_URL || "http://localhost:3000"))
    response.cookies.delete("session")
    return response
  }
}

export async function GET() {
  // Handle GET requests by redirecting to POST
  return NextResponse.redirect(new URL("/auth/signin", process.env.NEXTAUTH_URL || "http://localhost:3000"))
}
