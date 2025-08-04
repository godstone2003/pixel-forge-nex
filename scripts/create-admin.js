import bcrypt from "bcryptjs"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL)

async function createAdminUser() {
  try {
    // Generate proper hash for "admin123"
    const password = "admin123"
    const hash = await bcrypt.hash(password, 12)

    console.log("Generated hash:", hash)

    // Delete existing admin user
    await sql`DELETE FROM users WHERE email = 'admin@pixelforge.com'`

    // Insert new admin user
    const result = await sql`
      INSERT INTO users (email, password_hash, name, role) 
      VALUES ('admin@pixelforge.com', ${hash}, 'System Admin', 'admin')
      RETURNING id, email, name, role
    `

    console.log("Admin user created:", result[0])

    // Verify the password works
    const verification = await bcrypt.compare(password, hash)
    console.log("Password verification:", verification)
  } catch (error) {
    console.error("Error creating admin user:", error)
  }
}

createAdminUser()
