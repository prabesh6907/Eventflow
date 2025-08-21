"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  Download, 
  Filter,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign,
  Target,
  Award,
  MapPin,
  PieChart,
  LineChart
} from "lucide-react"
import { Navbar } from "@/components/navbar"

const eventMetrics = [
  {
    id: 1,
    name: "Tech Conference 2024",
    date: "2024-03-15",
    registrations: 245,
    attendance: 198,
    rating: 4.8,
    revenue: 12250,
    status: "completed"
  },
  {
    id: 2,
    name: "Workshop: AI Fundamentals",
    date: "2024-03-10",
    registrations: 89,
    attendance: 76,
    rating: 4.6,
    revenue: 3560,
    status: "completed"
  },
  {
    id: 3,
    name: "Networking Mixer",
    date: "2024-03-20",
    registrations: 156,
    attendance: 0,
    rating: 0,
    revenue: 0,
    status: "upcoming"
  },
  {
    id: 4,
    name: "Product Launch Event",
    date: "2024-03-25",
    registrations: 78,
    attendance: 0,
    rating: 0,
    revenue: 0,
    status: "upcoming"
  }
]

const overallStats = {
  totalEvents: 12,
  totalRegistrations: 1456,
  totalAttendance: 1234,
  averageRating: 4.7,
  totalRevenue: 45670,
  attendanceRate: 84.7,
  popularCategories: ["Technology", "Business", "Education", "Networking"],
  monthlyGrowth: 12.5
}

const demographicsData = [
  { age: "18-25", percentage: 28 },
  { age: "26-35", percentage: 42 },
  { age: "36-45", percentage: 21 },
  { age: "46+", percentage: 9 }
]

const locationData = [
  { city: "San Francisco", attendees: 245 },
  { city: "New York", attendees: 198 },
  { city: "Los Angeles", attendees: 167 },
  { city: "Chicago", attendees: 134 },
  { city: "Boston", attendees: 98 }
]

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("last-30-days")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const exportReport = (format: string) => {
    alert(`Exporting report in ${format.toUpperCase()} format...`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="organizer" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
            <p className="text-gray-600">Track your event performance and gain insights</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
            <div className="flex gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">Last 7 days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 days</SelectItem>
                  <SelectItem value="last-year">Last year</SelectItem>
                  <SelectItem value="all-time">All time</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="networking">Networking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={() => exportReport("pdf")} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button onClick={() => exportReport("csv")} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Events</p>
                  <p className="text-3xl font-bold text-gray-900">{overallStats.totalEvents}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{overallStats.monthlyGrowth}% from last month
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Registrations</p>
                  <p className="text-3xl font-bold text-gray-900">{overallStats.totalRegistrations.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +15% from last month
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
                  <p className="text-3xl font-bold text-gray-900">{overallStats.attendanceRate}%</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +2.3% from last month
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Rating</p>
                  <p className="text-3xl font-bold text-gray-900">{overallStats.averageRating}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <Award className="h-4 w-4 mr-1" />
                    Excellent feedback
                  </p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="events" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="events" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Event Performance
            </TabsTrigger>
            <TabsTrigger value="demographics" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Demographics
            </TabsTrigger>
            <TabsTrigger value="locations" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Locations
            </TabsTrigger>
            <TabsTrigger value="trends" className="flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Trends
            </TabsTrigger>
          </TabsList>

          {/* Event Performance */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>Event Performance Metrics</CardTitle>
                <CardDescription>
                  Detailed performance data for your events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4 font-semibold">Event Name</th>
                        <th className="text-left p-4 font-semibold">Date</th>
                        <th className="text-left p-4 font-semibold">Registrations</th>
                        <th className="text-left p-4 font-semibold">Attendance</th>
                        <th className="text-left p-4 font-semibold">Rate</th>
                        <th className="text-left p-4 font-semibold">Rating</th>
                        <th className="text-left p-4 font-semibold">Revenue</th>
                        <th className="text-left p-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {eventMetrics.map((event) => (
                        <tr key={event.id} className="border-b hover:bg-gray-50">
                          <td className="p-4">
                            <div className="font-medium">{event.name}</div>
                          </td>
                          <td className="p-4 text-gray-600">
                            {new Date(event.date).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-gray-400" />
                              {event.registrations}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-gray-400" />
                              {event.attendance}
                            </div>
                          </td>
                          <td className="p-4">
                            {event.status === "completed" ? (
                              <span className="text-green-600 font-medium">
                                {((event.attendance / event.registrations) * 100).toFixed(1)}%
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="p-4">
                            {event.rating > 0 ? (
                              <div className="flex items-center gap-1">
                                <Award className="h-4 w-4 text-yellow-500" />
                                <span className="font-medium">{event.rating}</span>
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="p-4">
                            {event.revenue > 0 ? (
                              <div className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4 text-green-500" />
                                <span className="font-medium">${event.revenue.toLocaleString()}</span>
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="p-4">
                            <Badge 
                              variant={event.status === "completed" ? "default" : "secondary"}
                              className={event.status === "completed" ? "bg-green-100 text-green-800" : ""}
                            >
                              {event.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Demographics */}
          <TabsContent value="demographics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Age Demographics</CardTitle>
                  <CardDescription>
                    Age distribution of event attendees
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {demographicsData.map((demo, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="font-medium">{demo.age}</span>
                        <div className="flex items-center gap-3 flex-1 mx-4">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${demo.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-10 text-right">{demo.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Registration Sources</CardTitle>
                  <CardDescription>
                    How attendees found your events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Direct</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full w-[45%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">45%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Social Media</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full w-[28%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">28%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Email</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full w-[18%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">18%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Referrals</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full w-[9%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">9%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Locations */}
          <TabsContent value="locations">
            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>
                  Where your attendees are coming from
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Top Cities</h4>
                    {locationData.map((location, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <MapPin className="h-4 w-4 text-blue-600" />
                          </div>
                          <span className="font-medium">{location.city}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">{location.attendees} attendees</span>
                          <Badge variant="outline">{index + 1}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Interactive map would be displayed here</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Showing attendee distribution across different regions
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trends */}
          <TabsContent value="trends">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Registration Trends</CardTitle>
                  <CardDescription>
                    Monthly registration patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center">
                      <LineChart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Line chart showing registration trends</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Monthly data for the past 12 months
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trends</CardTitle>
                  <CardDescription>
                    Revenue performance over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Bar chart showing revenue trends</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Monthly revenue for the past 12 months
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>
                  Important trends and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <h4 className="font-semibold">Growing Attendance</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Your events are seeing a 15% increase in attendance rates month over month.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Target className="h-5 w-5 text-blue-600" />
                      </div>
                      <h4 className="font-semibold">Prime Time Slots</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Events scheduled between 2-4 PM show the highest attendance rates.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Award className="h-5 w-5 text-purple-600" />
                      </div>
                      <h4 className="font-semibold">High Satisfaction</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Your average event rating of 4.7/5 is above industry standard.
                    </p>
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
