"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, ArrowLeft, Eye, EyeOff, Info, Users, Building2 } from "lucide-react"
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

// Mock system-assigned credentials for each organization
const orgCredentials = {
  "cs-dept": { username: "cs_org_2025", password: "CS@Org123" },
  "tech-club": { username: "tech_club_2025", password: "Tech@Club456" },
  "robotics-club": { username: "robot_soc_2025", password: "Robot@Soc789" },
  "ai-club": { username: "ai_club_2025", password: "AI@Club321" },
  "placement-cell": { username: "place_cell_2025", password: "Place@Cell654" },
  "student-council": { username: "stud_council_2025", password: "Stud@Council987" },
  "business-club": { username: "business_club_2025", password: "Business@Club123" },
  "design-society": { username: "design_soc_2025", password: "Design@Soc456" },
}

export default function OrganizerAuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedOrg, setSelectedOrg] = useState("")
  const [orgName, setOrgName] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const org = searchParams.get("org")
    if (org && organizations[org as keyof typeof organizations]) {
      setSelectedOrg(org)
      setOrgName(organizations[org as keyof typeof organizations])
    } else {
      router.push("/portal")
    }
  }, [searchParams, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const credentials = orgCredentials[selectedOrg as keyof typeof orgCredentials]

    if (username === credentials.username && password === credentials.password) {
      router.push(`/organizer?org=${selectedOrg}`)
    } else {
      setError("Invalid organization credentials. Please contact your admin for the correct credentials.")
    }

    setIsLoading(false)
  }

  const handleBack = () => {
    router.push("/portal/organization-selection")
  }

  const fillOrgCredentials = () => {
    const credentials = orgCredentials[selectedOrg as keyof typeof orgCredentials]
    setUsername(credentials.username)
    setPassword(credentials.password)
  }

  if (!selectedOrg) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px:8">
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

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px:8">
        <div className="w-full max-w-md">
          <Card className="shadow-xl border-0">
            <CardHeader className="space-y-4 text-center">
              <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold">Organizer Verification</CardTitle>
              <CardDescription>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Building2 className="h-4 w-4" />
                  <span className="font-medium">{orgName}</span>
                </div>
                Enter your organization credentials to access the organizer dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Organization Username</Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter organization username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Organization Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter organization password"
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

                <Button type="submit" className="w-full h-12" disabled={isLoading} size="lg">
                  {isLoading ? "Verifying..." : "Access Dashboard"}
                </Button>
              </form>

              {/* Demo Credentials Info */}
              <Alert className="mt-6">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <p className="font-medium">Demo Organization Credentials:</p>
                    <p className="text-sm">
                      Username:{" "}
                      <code className="bg-gray-100 px-1 rounded">
                        {orgCredentials[selectedOrg as keyof typeof orgCredentials].username}
                      </code>
                    </p>
                    <p className="text-sm">
                      Password:{" "}
                      <code className="bg-gray-100 px-1 rounded">
                        {orgCredentials[selectedOrg as keyof typeof orgCredentials].password}
                      </code>
                    </p>
                    <Button variant="outline" size="sm" onClick={fillOrgCredentials} className="mt-2 bg-transparent">
                      Fill Demo Credentials
                    </Button>
                  </div>
                </AlertDescription>
              </Alert>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">
                  <strong>Note:</strong> These credentials are shared by all organizers from your organization and are
                  managed by your system administrator.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
