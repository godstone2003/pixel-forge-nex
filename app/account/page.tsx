import { redirect } from "next/navigation"
import { getSession } from "@/lib/server-auth"
import { AccountSettings } from "@/components/account-settings"
import { SignoutButton } from "@/components/signout-button"

export default async function AccountPage() {
  const session = await getSession()

  if (!session) {
    redirect("/auth/signin")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">PixelForge Nexus</h1>
              <p className="text-sm text-gray-600">
                <a href="/dashboard" className="text-blue-600 hover:underline">
                  Dashboard
                </a>{" "}
                / Account Settings
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <SignoutButton className="text-red-600 hover:text-red-800" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <AccountSettings user={session.user} />
      </main>
    </div>
  )
}
