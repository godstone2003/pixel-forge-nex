import bcrypt from "bcryptjs"

async function generateHashes() {
  console.log("=== GENERATING CORRECT PASSWORD HASHES ===")

  const passwords = {
    "admin@123": "admin@123",
    lead123: "lead123",
    dev123: "dev123",
  }

  for (const [label, password] of Object.entries(passwords)) {
    console.log(`\n--- ${label} ---`)
    console.log(`Password: "${password}"`)

    const hash = await bcrypt.hash(password, 12)
    console.log(`Hash: ${hash}`)

    // Verify the hash works
    const isValid = await bcrypt.compare(password, hash)
    console.log(`Verification: ${isValid}`)

    // Test with wrong password
    const isInvalid = await bcrypt.compare("wrongpassword", hash)
    console.log(`Wrong password test: ${isInvalid}`)
  }
}

generateHashes().catch(console.error)
