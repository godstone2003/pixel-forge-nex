"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Switch } from "@/components/ui/switch"
import type { User } from "@/lib/db"

interface AccountSettingsProps {
  user: User & { mfa_enabled?: boolean }
}

export function AccountSettings({ user }: AccountSettingsProps) {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [mfaEnabled, setMfaEnabled] = useState(user.mfa_enabled ?? true)
  const [mfaLoading, setMfaLoading] = useState(false)

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match")
      return
    }

    if (newPassword.length < 6) {
      setMessage("New password must be at least 6 characters")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage("Password updated successfully")
        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")
      } else {
        setMessage(data.error || "Failed to update password")
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleMFAToggle = async (enabled: boolean) => {
    setMfaLoading(true)
    setMessage("")

    try {
      const response = await fetch(`/api/users/${user.id}/mfa`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mfaEnabled: enabled }),
      })

      const data = await response.json()

      if (response.ok) {
        setMfaEnabled(enabled)
        setMessage(data.message)
      } else {
        setMessage(data.error || "Failed to update MFA settings")
        // Revert the switch if the request failed
        setMfaEnabled(!enabled)
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.")
      setMfaEnabled(!enabled)
    } finally {
      setMfaLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input value={user.name} disabled />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={user.email} disabled />
            </div>
            <div>
              <Label>Role</Label>
              <Input value={user.role} disabled />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* MFA Toggle */}
          <div className="flex items-center justify-between p-4 border rounded">
            <div className="space-y-1">
              <Label className="text-base font-medium">Multi-Factor Authentication</Label>
              <p className="text-sm text-gray-600">
                Require email verification code when signing in for enhanced security
              </p>
            </div>
            <Switch checked={mfaEnabled} onCheckedChange={handleMFAToggle} disabled={mfaLoading} />
          </div>

          {message && (
            <Alert
              variant={
                message.includes("successfully") || message.includes("enabled") || message.includes("disabled")
                  ? "default"
                  : "destructive"
              }
            >
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
