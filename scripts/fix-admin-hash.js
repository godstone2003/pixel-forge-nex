import bcrypt from "bcryptjs"

async function fixAdminHash() {
  console.log("=== FIXING ADMIN PASSWORD HASH ===")

  const password = "admin@123"
  console.log(`Generating hash for password: "${password}"`)

  // Generate a fresh hash
  const hash = await bcrypt.hash(password, 12)
  console.log(`Generated hash: ${hash}`)

  // Verify it works
  const isValid = await bcrypt.compare(password, hash)
  console.log(`Verification test: ${isValid ? "✅ SUCCESS" : "❌ FAILED"}`)

  if (isValid) {
    console.log("\n=== SQL TO RUN ===")
    console.log(`UPDATE users SET password_hash = '${hash}' WHERE email = 'admin@pixelforge.com';`)
    console.log("\n=== VERIFICATION SQL ===")
    console.log("SELECT email, name, role, password_hash FROM users WHERE email = 'admin@pixelforge.com';")
  }

  console.log("\n=== AFTER RUNNING THE SQL ===")
  console.log("Try logging in with:")
  console.log("Email: admin@pixelforge.com")
  console.log("Password: admin@123")
}

fixAdminHash().catch(console.error)
