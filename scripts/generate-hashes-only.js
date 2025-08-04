import bcrypt from "bcryptjs"

async function generateHashes() {
  console.log("=== GENERATING PASSWORD HASHES ===\n")

  const passwords = [
    { label: "Admin", password: "admin@123", email: "admin@pixelforge.com" },
    { label: "Project Lead", password: "lead123", email: "john.lead@pixelforge.com" },
    { label: "Developer", password: "dev123", email: "alice.dev@pixelforge.com" },
  ]

  const results = []

  for (const { label, password, email } of passwords) {
    console.log(`--- ${label} ---`)
    console.log(`Password: "${password}"`)

    const hash = await bcrypt.hash(password, 12)
    console.log(`Hash: ${hash}`)

    // Verify the hash works
    const isValid = await bcrypt.compare(password, hash)
    console.log(`Verification: ${isValid ? "✅ SUCCESS" : "❌ FAILED"}`)

    results.push({ email, password, hash })
    console.log("")
  }

  // Generate SQL statements
  console.log("=== SQL STATEMENTS TO RUN ===\n")

  console.log("-- Clear existing data")
  console.log("UPDATE projects SET project_lead_id = NULL WHERE project_lead_id IS NOT NULL;")
  console.log("DELETE FROM project_assignments;")
  console.log("DELETE FROM documents;")
  console.log("DELETE FROM sessions;")
  console.log("DELETE FROM users;\n")

  console.log("-- Insert users with correct hashes")
  for (const { email, hash } of results) {
    if (email === "admin@pixelforge.com") {
      console.log(
        `INSERT INTO users (email, password_hash, name, role) VALUES ('${email}', '${hash}', 'System Admin', 'admin');`,
      )
    } else if (email === "john.lead@pixelforge.com") {
      console.log(
        `INSERT INTO users (email, password_hash, name, role) VALUES ('${email}', '${hash}', 'John Smith', 'project_lead');`,
      )
    } else if (email === "alice.dev@pixelforge.com") {
      console.log(
        `INSERT INTO users (email, password_hash, name, role) VALUES ('${email}', '${hash}', 'Alice Brown', 'developer');`,
      )
    }
  }

  // Add other users with same hashes
  const leadHash = results.find((r) => r.email === "john.lead@pixelforge.com").hash
  const devHash = results.find((r) => r.email === "alice.dev@pixelforge.com").hash

  console.log(`\n-- Additional project leads`)
  console.log(
    `INSERT INTO users (email, password_hash, name, role) VALUES ('sarah.lead@pixelforge.com', '${leadHash}', 'Sarah Johnson', 'project_lead');`,
  )
  console.log(
    `INSERT INTO users (email, password_hash, name, role) VALUES ('mike.lead@pixelforge.com', '${leadHash}', 'Mike Wilson', 'project_lead');`,
  )

  console.log(`\n-- Additional developers`)
  console.log(
    `INSERT INTO users (email, password_hash, name, role) VALUES ('bob.dev@pixelforge.com', '${devHash}', 'Bob Davis', 'developer');`,
  )
  console.log(
    `INSERT INTO users (email, password_hash, name, role) VALUES ('carol.dev@pixelforge.com', '${devHash}', 'Carol Miller', 'developer');`,
  )
  console.log(
    `INSERT INTO users (email, password_hash, name, role) VALUES ('david.dev@pixelforge.com', '${devHash}', 'David Garcia', 'developer');`,
  )

  console.log(`\n-- Verify users`)
  console.log(`SELECT id, email, name, role FROM users ORDER BY role, name;`)

  console.log("\n=== CREDENTIALS TO TEST ===")
  console.log("Admin: admin@pixelforge.com / admin@123")
  console.log("Project Lead: john.lead@pixelforge.com / lead123")
  console.log("Developer: alice.dev@pixelforge.com / dev123")
}

generateHashes().catch(console.error)
