const bcrypt = require("bcryptjs")

async function generateHash() {
  const password = "admin123"
  const hash = await bcrypt.hash(password, 12)
  console.log('Password hash for "admin123":', hash)

  // Also verify it works
  const isValid = await bcrypt.compare(password, hash)
  console.log("Hash verification:", isValid)
}

generateHash()
