import { useState } from "react"
import { Route, Routes, useNavigate } from "react-router-dom"
import PrivateRoute from "@/boilerplate/common/PrivateRoute"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export const base = "/boilerplate/embed"

function PrivateRouteEmbed() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  // Re-enter the protected route when auth state changes, like a real app would on sign-in/out.
  // (Done in handlers, not an effect: an effect on mount races the redirect and leaves a blank page.)
  const reenter = () => { void navigate(`${base}/privateroute/secret`, { replace: true }) }
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap gap-6">
        <Label>
          <Switch
            checked={isAuthenticated}
            onCheckedChange={(v) => {
              setIsAuthenticated(v)
              reenter()
            }}
          />{" "}
          isAuthenticated
        </Label>
        <Label>
          <Switch
            checked={isLoading}
            onCheckedChange={(v) => {
              setIsLoading(v)
              reenter()
            }}
          />{" "}
          isLoading
        </Label>
      </div>
      <Routes>
        <Route
          element={
            <PrivateRoute
              isAuthenticated={isAuthenticated}
              isLoading={isLoading}
              redirectTo={`${base}/privateroute/login`}
            />
          }
        >
          <Route
            path="secret"
            element={
              <Alert>
                <AlertTitle>Secret content</AlertTitle>
                <AlertDescription>You are signed in.</AlertDescription>
              </Alert>
            }
          />
        </Route>
        <Route
          path="login"
          element={
            <Alert variant="destructive">
              <AlertTitle>Redirected to /login</AlertTitle>
              <AlertDescription>Not authenticated.</AlertDescription>
            </Alert>
          }
        />
      </Routes>
    </div>
  )
}

export default PrivateRouteEmbed
