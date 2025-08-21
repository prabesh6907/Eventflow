"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, ArrowLeft, Eye, EyeOff, Lock, User } from "lucide-react"
import Link from "next/link"

const organizations = {
  "cs-dept": "Computer Science Department",
  "tech-club": "Technology Club",
  "robotics-club": "Robotics Society",
  "ai-club": "AI/ML Club",
  "placement-cell": "Placement Cell",
  "student-council": "Student Council",
  "business-club": "Business Club",
  "design-society": "Design Society",
}

// Mock credentials for each organization
const organizationCredentials = {
  "cs-dept": { username: "cs_org", password: "cs2025" },
  "tech-club": { username: "tech_org", password: "tech2025" },
  "robotics-club": { username: "robot_org", password: "robot2025" },
  "ai-club": { username: "ai_org", password: "ai2025" },
  "placement-cell": { username: "place_org", password: "place2025" },
  "student-council": { username: "council_org", password: "council2025" },
  "business-club": { username: "business_org", password: "business2025" },
  "design-society": { username: "design_org", password: "design2025" },
}

export default function PortalLoginPage() {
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

    if (org && organizations[org as keyof typeof organizations] && role) {
      setSelectedOrg(org)
      setSelectedRole(role)
      setOrgName(organizations[org as keyof typeof organizations])
    } else {
      router.push("/portal")
    }
  }, [searchParams, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const orgCredentials = organizationCredentials[selectedOrg as keyof typeof organizationCredentials]

    if (username === orgCredentials?.username && password === orgCredentials?.password) {
      // Successful login - redirect to appropriate dashboard
      if (selectedRole === "organizer") {
        router.push(`/organizer?org=${selectedOrg}`)
      } else if (selectedRole === "participant") {
        router.push(`/participant?org=${selectedOrg}`)
      } else if (selectedRole === "admin") {
        router.push(`/admin?org=${selectedOrg}`)
      }
    } else {
      setError("Invalid username or password. Please try again.")
    }

    setIsLoading(false)
  }

  const handleBack = () => {
    router.push(`/portal/role-selection?org=${selectedOrg}`)
  }

  if (!selectedOrg || !selectedRole) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-blue-600">Eventflow</span>
              </Link>
            </div>
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
              ✓
            </div>
            <div className="w-8 h-1 bg-green-600 rounded"></div>
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
              ✓
            </div>
            <div className="w-8 h-1 bg-green-600 rounded"></div>
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
              3
            </div>
          </div>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl">Login as {selectedRole}</CardTitle>
            <CardDescription>
              Enter your credentials for <span className="font-semibold text-blue-600">{orgName}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 text-center">Demo credentials for testing:</p>
              <div className="text-xs text-center mt-2 space-y-1">
                <p>
                  <strong>Username:</strong>{" "}
                  {organizationCredentials[selectedOrg as keyof typeof organizationCredentials]?.username}
                </p>
                <p>
                  <strong>Password:</strong>{" "}
                  {organizationCredentials[selectedOrg as keyof typeof organizationCredentials]?.password}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
