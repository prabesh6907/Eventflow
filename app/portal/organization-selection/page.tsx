"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, ArrowLeft, Building2, ChevronRight, Plus } from "lucide-react"
import { RequestServiceModal } from "@/components/request-service-modal"
import Link from "next/link"

const organizations = [
  { id: "cs-dept", name: "Computer Science Department" },
  { id: "tech-club", name: "Technology Club" },
  { id: "robotics-club", name: "Robotics Society" },
  { id: "ai-club", name: "AI/ML Club" },
  { id: "placement-cell", name: "Placement Cell" },
  { id: "student-council", name: "Student Council" },
  { id: "business-club", name: "Business Club" },
  { id: "design-society", name: "Design Society" },
]

export default function OrganizationSelectionPage() {
  const [selectedOrg, setSelectedOrg] = useState("")
  const [requestModalOpen, setRequestModalOpen] = useState(false)
  const router = useRouter()

  const handleContinue = () => {
    if (selectedOrg) {
      router.push(`/organizer-auth?org=${selectedOrg}`)
    }
  }

  const handleBack = () => {
    router.push("/portal")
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

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                ✓
              </div>
              <div className="w-8 h-1 bg-green-600 rounded"></div>
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
            </div>
          </div>

          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl">Select Your Organization</CardTitle>
              <CardDescription>Choose the organization you want to create events for</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Select value={selectedOrg} onValueChange={setSelectedOrg}>
                  <SelectTrigger className="w-full h-12">
                    <SelectValue placeholder="Choose your organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button onClick={handleContinue} disabled={!selectedOrg} className="w-full h-12" size="lg">
                  Continue to Dashboard
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>

                <div className="text-center space-y-3">
                  <p className="text-sm text-gray-600">
                    Don't see your organization? Request service and get your organization onboard.
                  </p>
                  <Button variant="outline" onClick={() => setRequestModalOpen(true)} className="w-full h-12">
                    <Plus className="h-4 w-4 mr-2" />
                    Request New Organization
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <RequestServiceModal open={requestModalOpen} onOpenChange={setRequestModalOpen} />
    </div>
  )
}
