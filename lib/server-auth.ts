import { cookies } from "next/headers"
import { sql } from "./db"
import { randomBytes } from "crypto"
import type { User } from "./db"

export async function createSession(userId: number): Promise<string> {
  console.log("Creating session for user:", userId)

  if (!sql) {
    throw new Error("Database connection not available in createSession")
  }

  const sessionId = randomBytes(32).toString("hex")
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  console.log("Inserting session into database:", { sessionId: sessionId.substring(0, 10) + "...", userId, expiresAt })

  try {
    await sql`
      INSERT INTO sessions (id, user_id, expires_at)
      VALUES (${sessionId}, ${userId}, ${expiresAt})
    `
    console.log("Session inserted into database successfully")
  } catch (dbError) {
    console.error("Database error when creating session:", dbError)
    throw dbError
  }

  try {
    const cookieStore = await cookies()
    cookieStore.set("session", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    })
    console.log("Session cookie set successfully")
  } catch (cookieError) {
    console.error("Cookie error when creating session:", cookieError)
    throw cookieError
  }

  return sessionId
}

export async function getSession(): Promise<{ user: User } | null> {
  try {
    if (!sql) {
      console.error("Database connection not available in getSession")
      return null
    }

    let cookieStore
    try {
      cookieStore = await cookies()
    } catch (cookieError) {
      // Only log in development
      if (process.env.NODE_ENV === 'development') {
        if (cookieError instanceof Error) {
          console.log("Could not access cookies (likely client-side call):", cookieError.message)
        } else {
          console.log("Could not access cookies (likely client-side call):", cookieError)
        }
      }
      return null
    }

    const sessionId = cookieStore.get("session")?.value

    if (!sessionId) {
      return null
    }

    const sessions = await sql`
      SELECT s.*, u.* FROM sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.id = ${sessionId} AND s.expires_at > NOW()
    `

    if (sessions.length === 0) {
      return null
    }

    const session = sessions[0]

    return {
      user: {
        id: session.user_id,
        email: session.email,
        password_hash: session.password_hash,
        name: session.name,
        role: session.role,
        created_at: session.created_at,
        updated_at: session.updated_at,
      },
    }
  } catch (error) {
    console.error("Session error:", error)
    return null
  }
}

export async function deleteSession(): Promise<void> {
  try {
    if (!sql) {
      console.error("Database connection not available in deleteSession")
      return
    }

    const cookieStore = await cookies()
    const sessionId = cookieStore.get("session")?.value

    if (sessionId) {
      await sql`DELETE FROM sessions WHERE id = ${sessionId}`
      console.log("Session deleted from database")
    }

    cookieStore.delete("session")
    console.log("Session cookie deleted")
  } catch (error) {
    console.error("Delete session error:", error)
  }
}

export async function requireAuth() {
  const session = await getSession()
  if (!session) {
    throw new Error("Authentication required")
  }
  return session
}

export async function requireRole(allowedRoles: string[]) {
  const session = await requireAuth()
  if (!allowedRoles.includes(session.user.role)) {
    throw new Error("Insufficient permissions")
  }
  return session
} 