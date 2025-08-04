// This script will help us understand what's in the database
console.log("=== DATABASE STATE CHECK ===")
console.log("Environment variables available:")
console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL)
console.log("NODE_ENV:", process.env.NODE_ENV)

// List all environment variables that contain 'DATABASE'
const dbEnvVars = Object.keys(process.env).filter((key) => key.includes("DATABASE"))
console.log("Database-related env vars:", dbEnvVars)

if (process.env.DATABASE_URL) {
  console.log("DATABASE_URL starts with:", process.env.DATABASE_URL.substring(0, 20) + "...")
} else {
  console.log("❌ DATABASE_URL is not set!")
  console.log("Available environment variables:")
  console.log(Object.keys(process.env).sort())
}
