"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, ArrowLeft, Eye, EyeOff, Info } from "lucide-react"

const organizations = {
  "cs-dept": "Computer Science Department",
  "tech-club": "Technology Club",
  "robotics-club": "Robotics Society",
  "ai-club": "AI/ML Club",
  "placement-cell": "Placement Cell",
  "student-council": "Student Council",
}

const demoCredentials = {
  admin: { username: "admin", password: "admin" },
  organizer: { username: "organizer", password: "organizer" },
  participant: { username: "participant", password: "participant" },
}

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedOrg, setSelectedOrg] = useState("")
  const [selectedRole, setSelectedRole] = useState("")
  const [orgName, setOrgName] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const org = searchParams.get("org")
    const role = searchParams.get("role")

    if (org && role && organizations[org as keyof typeof organizations]) {
      setSelectedOrg(org)
      setSelectedRole(role)
      setOrgName(organizations[org as keyof typeof organizations])
    } else {
      router.push("/")
    }
  }, [searchParams, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const credentials = demoCredentials[selectedRole as keyof typeof demoCredentials]

    if (username === credentials.username && password === credentials.password) {
      // Successful login - redirect to appropriate dashboard
      router.push(`/${selectedRole}`)
    } else {
      setError("Invalid credentials. Please check the demo credentials below.")
    }

    setIsLoading(false)
  }

  const handleBack = () => {
    router.push(`/role-selection?org=${selectedOrg}`)
  }

  const fillDemoCredentials = () => {
    const credentials = demoCredentials[selectedRole as keyof typeof demoCredentials]
    setUsername(credentials.username)
    setPassword(credentials.password)
  }

  if (!selectedOrg || !selectedRole) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <div className="p-2 bg-blue-600 rounded-lg mr-2">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-blue-600">Eventflow</span>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">
              {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Login
            </CardTitle>
            <CardDescription className="text-center">Sign in to {orgName}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Demo Credentials Info */}
            <Alert className="mt-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-medium">Demo Credentials:</p>
                  <p className="text-sm">
                    Username:{" "}
                    <code className="bg-gray-100 px-1 rounded">
                      {demoCredentials[selectedRole as keyof typeof demoCredentials].username}
                    </code>
                  </p>
                  <p className="text-sm">
                    Password:{" "}
                    <code className="bg-gray-100 px-1 rounded">
                      {demoCredentials[selectedRole as keyof typeof demoCredentials].password}
                    </code>
                  </p>
                  <Button variant="outline" size="sm" onClick={fillDemoCredentials} className="mt-2">
                    Fill Demo Credentials
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to role selection
          </Button>
        </div>
      </div>
    </div>
  )
}
