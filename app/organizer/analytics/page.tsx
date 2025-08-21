"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, TrendingUp, Award, BarChart3, PieChart, Download, Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"

// Mock analytics data
const analyticsData = {
  overview: {
    totalEvents: 12,
    totalRegistrations: 345,
    totalAttendees: 298,
    certificatesIssued: 267,
    averageAttendance: 86.4,
    popularEventType: "Workshop"
  },
  eventPerformance: [
    { name: "Advanced React Workshop", registrations: 45, attendance: 38, rating: 4.8 },
    { name: "Data Structures & Algorithms", registrations: 67, attendance: 59, rating: 4.6 },
    { name: "Web Development Bootcamp", registrations: 32, attendance: 28, rating: 4.9 },
    { name: "Machine Learning Basics", registrations: 55, attendance: 48, rating: 4.7 },
    { name: "Cloud Computing Workshop", registrations: 38, attendance: 33, rating: 4.5 },
  ],
  monthlyTrends: [
    { month: "Jan", events: 3, registrations: 89, attendance: 76 },
    { month: "Feb", events: 2, registrations: 67, attendance: 58 },
    { month: "Mar", events: 4, registrations: 123, attendance: 108 },
    { month: "Apr", events: 3, registrations: 66, attendance: 56 },
  ]
}

const organizationNames = {
  "cs-dept": "Computer Science Department",
  "tech-club": "Technology Club",
  "robotics-club": "Robotics Society",
  "ai-club": "AI/ML Club",
  "placement-cell": "Placement Cell",
  "student-council": "Student Council",
}

export default function OrganizerAnalytics() {
  const searchParams = useSearchParams()
  const [orgId, setOrgId] = useState("")

  useEffect(() => {
    const org = searchParams.get("org")
    if (org) {
      setOrgId(org)
    }
  }, [searchParams])

  const currentOrgName = organizationNames[orgId as keyof typeof organizationNames] || "Organization"

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="organizer" organizationName={currentOrgName} organizationId={orgId} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Track your event performance and engagement metrics</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Events</p>
                  <p className="text-3xl font-bold">{analyticsData.overview.totalEvents}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Registrations</p>
                  <p className="text-3xl font-bold">{analyticsData.overview.totalRegistrations}</p>
                </div>
                <Users className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Average Attendance</p>
                  <p className="text-3xl font-bold">{analyticsData.overview.averageAttendance}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Certificates Issued</p>
                  <p className="text-3xl font-bold">{analyticsData.overview.certificatesIssued}</p>
                </div>
                <Award className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="performance">Event Performance</TabsTrigger>
            <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle>Event Performance Analysis</CardTitle>
                <CardDescription>Detailed breakdown of individual event metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.eventPerformance.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{event.name}</h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span>👥 {event.registrations} registered</span>
                          <span>✅ {event.attendance} attended</span>
                          <span>⭐ {event.rating} rating</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round((event.attendance / event.registrations) * 100)}%
                        </div>
                        <div className="text-sm text-gray-500">Attendance Rate</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
                <CardDescription>Track your organization's event activity over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {analyticsData.monthlyTrends.map((month, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-semibold text-lg">{month.month} 2025</h4>
                        <Badge variant="outline">{month.events} events</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-blue-600">{month.events}</div>
                          <div className="text-sm text-gray-500">Events</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">{month.registrations}</div>
                          <div className="text-sm text-gray-500">Registrations</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-600">{month.attendance}</div>
                          <div className="text-sm text-gray-500">Attendance</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights">
            <Card>
              <CardHeader>
                <CardTitle>Key Insights & Recommendations</CardTitle>
                <CardDescription>AI-powered insights to improve your events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-green-800 mb-2">🎯 High Engagement</h4>
                    <p className="text-gray-600">Your workshops have 15% higher attendance rates than seminars. Consider organizing more hands-on workshops.</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-blue-800 mb-2">📈 Growth Opportunity</h4>
                    <p className="text-gray-600">Events scheduled between 10 AM - 2 PM show better attendance. Optimize your timing for maximum participation.</p>
                  </div>
                  
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Capacity Optimization</h4>
                    <p className="text-gray-600">Your events are consistently overbooked. Consider increasing capacity or creating waitlists for popular events.</p>
                  </div>
                  
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-purple-800 mb-2">🏆 Top Performer</h4>
                    <p className="text-gray-600">Web Development Bootcamp has the highest satisfaction rating (4.9/5). Use this format as a template for future events.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
