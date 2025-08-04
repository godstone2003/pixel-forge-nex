import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

export function DatabaseError() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Database Connection Required
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertDescription>
              The DATABASE_URL environment variable is not set. Please add the Neon integration to continue.
            </AlertDescription>
          </Alert>

          <div className="mt-4 space-y-2 text-sm text-gray-600">
            <p>
              <strong>To fix this:</strong>
            </p>
            

            <div className="mt-4 p-3 bg-blue-50 rounded">
              <p className="text-blue-800 font-medium">Alternative:</p>
              <p className="text-blue-700 text-xs">
                If you have a Neon database URL, you can manually add it as an environment variable named "DATABASE_URL"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
