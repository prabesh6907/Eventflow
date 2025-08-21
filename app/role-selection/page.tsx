"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, ArrowLeft, Users, Shield, UserCheck } from "lucide-react"

const organizations = {
  "cs-dept": "Computer Science Department",
  "tech-club": "Technology Club",
  "robotics-club": "Robotics Society",
  "ai-club": "AI/ML Club",
  "placement-cell": "Placement Cell",
  "student-council": "Student Council",
}

const roles = [
  {
    id: "organizer",
    title: "Organizer",
    description: "Create and manage events, build registration forms, track attendance",
    icon: Users,
    features: ["Create Events", "Manage Registrations", "Generate QR Codes", "Issue Certificates"],
  },
  {
    id: "participant",
    title: "Participant",
    description: "Register for events, check-in with QR codes, receive certificates",
    icon: UserCheck,
    features: ["Browse Events", "Quick Registration", "QR Check-in", "Download Certificates"],
  },
  {
    id: "admin",
    title: "Admin",
    description: "Monitor system activity, manage users, view analytics and reports",
    icon: Shield,
    features: ["User Management", "System Analytics", "Activity Logs", "Organization Settings"],
  },
]

export default function RoleSelectionPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedOrg, setSelectedOrg] = useState("")
  const [orgName, setOrgName] = useState("")

  useEffect(() => {
    const org = searchParams.get("org")
    if (org && organizations[org as keyof typeof organizations]) {
      setSelectedOrg(org)
      setOrgName(organizations[org as keyof typeof organizations])
    } else {
      router.push("/")
    }
  }, [searchParams, router])

  const handleRoleSelect = (roleId: string) => {
    router.push(`/login?org=${selectedOrg}&role=${roleId}`)
  }

  const handleBack = () => {
    router.push("/")
  }

  if (!selectedOrg) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-blue-600">Eventflow</span>
            </div>
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Role</h1>
          <p className="text-lg text-gray-600">
            Select your role for <span className="font-semibold text-blue-600">{orgName}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const IconComponent = role.icon
            return (
              <Card
                key={role.id}
                className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-0 shadow-lg"
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription className="text-sm">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" onClick={() => handleRoleSelect(role.id)}>
                    Continue as {role.title}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Need help choosing? Contact your organization administrator for guidance.
          </p>
        </div>
      </div>
    </div>
  )
}
