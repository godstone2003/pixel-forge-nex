import bcrypt from "bcryptjs"

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    const result = await bcrypt.compare(password, hash)
    //console.log("Password comparison - input length:", password.length, "hash length:", hash.length, "result:", result)
    return result
  } catch (error) {
    console.error("Password verification error:", error)
    return false
  }
}
