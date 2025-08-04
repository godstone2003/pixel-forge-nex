import bcrypt from "bcryptjs"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL)

async function createUsersWithRealHashes() {
  try {
    console.log("=== CREATING USERS WITH REAL HASHES ===")

    // Generate real hashes
    console.log("Generating password hashes...")
    const adminHash = await bcrypt.hash("admin@123", 12)
    const leadHash = await bcrypt.hash("lead123", 12)
    const devHash = await bcrypt.hash("dev123", 12)

    console.log("Admin hash generated:", adminHash.substring(0, 20) + "...")
    console.log("Lead hash generated:", leadHash.substring(0, 20) + "...")
    console.log("Dev hash generated:", devHash.substring(0, 20) + "...")

    // Verify hashes work
    console.log("\nVerifying hashes...")
    console.log("Admin verification:", await bcrypt.compare("admin@123", adminHash))
    console.log("Lead verification:", await bcrypt.compare("lead123", leadHash))
    console.log("Dev verification:", await bcrypt.compare("dev123", devHash))

    // Clear existing data safely
    console.log("\nClearing existing data...")
    await sql`UPDATE projects SET project_lead_id = NULL WHERE project_lead_id IS NOT NULL`
    await sql`DELETE FROM project_assignments`
    await sql`DELETE FROM documents`
    await sql`DELETE FROM sessions`
    await sql`DELETE FROM users`

    // Insert admin user
    console.log("\nCreating admin user...")
    await sql`
      INSERT INTO users (email, password_hash, name, role) 
      VALUES ('admin@pixelforge.com', ${adminHash}, 'System Admin', 'admin')
    `

    // Insert project leads
    console.log("Creating project leads...")
    await sql`
      INSERT INTO users (email, password_hash, name, role) VALUES 
      ('john.lead@pixelforge.com', ${leadHash}, 'John Smith', 'project_lead'),
      ('sarah.lead@pixelforge.com', ${leadHash}, 'Sarah Johnson', 'project_lead'),
      ('mike.lead@pixelforge.com', ${leadHash}, 'Mike Wilson', 'project_lead')
    `

    // Insert developers
    console.log("Creating developers...")
    await sql`
      INSERT INTO users (email, password_hash, name, role) VALUES 
      ('alice.dev@pixelforge.com', ${devHash}, 'Alice Brown', 'developer'),
      ('bob.dev@pixelforge.com', ${devHash}, 'Bob Davis', 'developer'),
      ('carol.dev@pixelforge.com', ${devHash}, 'Carol Miller', 'developer'),
      ('david.dev@pixelforge.com', ${devHash}, 'David Garcia', 'developer')
    `

    // Verify users were created
    console.log("\nVerifying users were created...")
    const users = await sql`SELECT id, email, name, role FROM users ORDER BY role, name`
    console.table(users)

    // Test login for each user type
    console.log("\n=== TESTING LOGINS ===")

    // Test admin login
    const adminUser = await sql`SELECT * FROM users WHERE email = 'admin@pixelforge.com'`
    if (adminUser.length > 0) {
      const adminLoginTest = await bcrypt.compare("admin@123", adminUser[0].password_hash)
      console.log("Admin login test:", adminLoginTest ? "✅ SUCCESS" : "❌ FAILED")
    }

    // Test project lead login
    const leadUser = await sql`SELECT * FROM users WHERE email = 'john.lead@pixelforge.com'`
    if (leadUser.length > 0) {
      const leadLoginTest = await bcrypt.compare("lead123", leadUser[0].password_hash)
      console.log("Project lead login test:", leadLoginTest ? "✅ SUCCESS" : "❌ FAILED")
    }

    // Test developer login
    const devUser = await sql`SELECT * FROM users WHERE email = 'alice.dev@pixelforge.com'`
    if (devUser.length > 0) {
      const devLoginTest = await bcrypt.compare("dev123", devUser[0].password_hash)
      console.log("Developer login test:", devLoginTest ? "✅ SUCCESS" : "❌ FAILED")
    }

    console.log("\n✅ All users created successfully!")
    console.log("\n📋 LOGIN CREDENTIALS:")
    console.log("Admin: admin@pixelforge.com / admin@123")
    console.log("Project Lead: john.lead@pixelforge.com / lead123")
    console.log("Developer: alice.dev@pixelforge.com / dev123")
  } catch (error) {
    console.error("❌ Error creating users:", error)
  }
}

createUsersWithRealHashes()
