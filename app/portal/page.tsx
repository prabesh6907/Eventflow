"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, ArrowLeft, Users, UserCheck, ChevronRight } from "lucide-react"
import Link from "next/link"

const roles = [
  {
    id: "organizer",
    title: "Organizer",
    description: "Create and manage events for your organization",
    icon: Users,
    features: ["Create Events", "Manage Registrations", "Generate QR Codes", "Issue Certificates"],
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "participant",
    title: "Participant",
    description: "Discover and join events from various organizations",
    icon: UserCheck,
    features: ["Browse Events", "Quick Registration", "QR Check-in", "Download Certificates"],
    color: "bg-green-100 text-green-600",
  },
]

export default function PortalPage() {
  const router = useRouter()

  const handleRoleSelect = (roleId: string) => {
    if (roleId === "organizer") {
      router.push("/portal/organization-selection")
    } else {
      router.push("/participant-auth")
    }
  }

  const handleBack = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-300">Eventflow</span>
            </Link>
            <Button variant="ghost" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="w-8 h-1 bg-gray-200 rounded"></div>
              <div className="w-8 h-8 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Role</h1>
            <p className="text-lg text-gray-600">How would you like to use Eventflow?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {roles.map((role) => {
              const IconComponent = role.icon
              return (
                <Card
                  key={role.id}
                  className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105 border-0 shadow-lg"
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`mx-auto mb-4 p-4 ${role.color} rounded-full w-fit`}>
                      <IconComponent className="h-10 w-10" />
                    </div>
                    <CardTitle className="text-2xl">{role.title}</CardTitle>
                    <CardDescription className="text-base">{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full h-12" onClick={() => handleRoleSelect(role.id)}>
                      Continue as {role.title}
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
