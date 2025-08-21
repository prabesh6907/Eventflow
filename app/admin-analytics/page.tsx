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
  Building2, 
  Download, 
  Activity,
  Shield,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Globe,
  PieChart,
  LineChart
} from "lucide-react"
import { Navbar } from "@/components/navbar"

const systemMetrics = {
  totalOrganizations: 6,
  activeOrganizations: 6,
  totalEvents: 55,
  completedEvents: 42,
  upcomingEvents: 13,
  totalUsers: 634,
  organizers: 24,
  participants: 610,
  totalRevenue: 125400,
  monthlyGrowthOrgs: 8.3,
  monthlyGrowthUsers: 15.2,
  monthlyGrowthEvents: 12.7,
  systemUptime: 99.9,
  averageEventRating: 4.6
}

const organizationMetrics = [
  {
    id: 1,
    name: "Computer Science Department",
    events: 12,
    users: 156,
    revenue: 45600,
    avgRating: 4.8,
    status: "active",
    lastActive: "2024-08-20"
  },
  {
    id: 2,
    name: "Placement Cell",
    events: 15,
    users: 234,
    revenue: 52800,
    avgRating: 4.7,
    status: "active",
    lastActive: "2024-08-19"
  },
  {
    id: 3,
    name: "Technology Club",
    events: 8,
    users: 89,
    revenue: 12600,
    avgRating: 4.5,
    status: "active",
    lastActive: "2024-08-18"
  },
  {
    id: 4,
    name: "Student Council",
    events: 10,
    users: 78,
    revenue: 8900,
    avgRating: 4.4,
    status: "active",
    lastActive: "2024-08-17"
  },
  {
    id: 5,
    name: "Robotics Society",
    events: 6,
    users: 45,
    revenue: 3600,
    avgRating: 4.6,
    status: "active",
    lastActive: "2024-08-15"
  },
  {
    id: 6,
    name: "AI/ML Club",
    events: 4,
    users: 32,
    revenue: 1900,
    avgRating: 4.3,
    status: "active",
    lastActive: "2024-08-14"
  }
]

const systemAlerts = [
  {
    id: 1,
    type: "warning",
    title: "High Server Load",
    message: "Server CPU usage is at 85%. Consider scaling resources.",
    time: "2 hours ago"
  },
  {
    id: 2,
    type: "info", 
    title: "System Maintenance",
    message: "Scheduled maintenance window on August 25, 2025 from 2-4 AM.",
    time: "1 day ago"
  },
  {
    id: 3,
    type: "success",
    title: "Backup Completed",
    message: "Daily backup completed successfully.",
    time: "6 hours ago"
  }
]

export default function AdminAnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("last-30-days")

  const exportReport = (format: string) => {
    alert(`Exporting admin report in ${format.toUpperCase()} format...`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" organizationName="System Administration" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">System Analytics</h1>
            <p className="text-gray-600">Monitor system performance and organization metrics</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mt-4 md:mt-0">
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

        {/* System Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Organizations</p>
                  <p className="text-3xl font-bold text-gray-900">{systemMetrics.totalOrganizations}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{systemMetrics.monthlyGrowthOrgs}% from last month
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{systemMetrics.totalUsers}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{systemMetrics.monthlyGrowthUsers}% from last month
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
                  <p className="text-sm font-medium text-gray-600">Total Events</p>
                  <p className="text-3xl font-bold text-gray-900">{systemMetrics.totalEvents}</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +{systemMetrics.monthlyGrowthEvents}% from last month
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">System Uptime</p>
                  <p className="text-3xl font-bold text-gray-900">{systemMetrics.systemUptime}%</p>
                  <p className="text-sm text-green-600 flex items-center mt-1">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Excellent performance
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Alerts */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              System Alerts
            </CardTitle>
            <CardDescription>
              Recent system notifications and alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {systemAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className={`p-2 rounded-lg ${
                    alert.type === 'warning' ? 'bg-yellow-100' :
                    alert.type === 'success' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {alert.type === 'warning' ? (
                      <AlertTriangle className={`h-4 w-4 text-yellow-600`} />
                    ) : alert.type === 'success' ? (
                      <CheckCircle className={`h-4 w-4 text-green-600`} />
                    ) : (
                      <Activity className={`h-4 w-4 text-blue-600`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{alert.title}</h4>
                    <p className="text-sm text-gray-600">{alert.message}</p>
                  </div>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="organizations" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="organizations" className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Organizations
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              System Metrics
            </TabsTrigger>
            <TabsTrigger value="usage" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Usage Analytics
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Reports
            </TabsTrigger>
          </TabsList>

          {/* Organization Performance */}
          <TabsContent value="organizations">
            <Card>
              <CardHeader>
                <CardTitle>Organization Performance</CardTitle>
                <CardDescription>
                  Performance metrics for all organizations in the system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4 font-semibold">Organization</th>
                        <th className="text-left p-4 font-semibold">Events</th>
                        <th className="text-left p-4 font-semibold">Users</th>
                        <th className="text-left p-4 font-semibold">Revenue</th>
                        <th className="text-left p-4 font-semibold">Rating</th>
                        <th className="text-left p-4 font-semibold">Status</th>
                        <th className="text-left p-4 font-semibold">Last Active</th>
                      </tr>
                    </thead>
                    <tbody>
                      {organizationMetrics.map((org) => (
                        <tr key={org.id} className="border-b hover:bg-gray-50">
                          <td className="p-4">
                            <div className="font-medium">{org.name}</div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              {org.events}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-gray-400" />
                              {org.users}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4 text-green-500" />
                              <span className="font-medium">${org.revenue.toLocaleString()}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-1">
                              <Award className="h-4 w-4 text-yellow-500" />
                              <span className="font-medium">{org.avgRating}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge className="bg-green-100 text-green-800">
                              {org.status}
                            </Badge>
                          </td>
                          <td className="p-4 text-gray-600">
                            {new Date(org.lastActive).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Metrics */}
          <TabsContent value="system">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Resource Usage</CardTitle>
                  <CardDescription>
                    System resource utilization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">CPU Usage</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full w-[85%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">85%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Memory Usage</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full w-[67%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">67%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Storage Usage</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full w-[42%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">42%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Network I/O</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full w-[28%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">28%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>
                    Key performance indicators
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">99.9%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">245ms</div>
                      <div className="text-sm text-gray-600">Avg Response Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">1,234</div>
                      <div className="text-sm text-gray-600">Requests/minute</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Usage Analytics */}
          <TabsContent value="usage">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>User Activity</CardTitle>
                  <CardDescription>
                    Daily active users and engagement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center">
                      <LineChart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">User activity chart</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Daily active users for the past 30 days
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feature Usage</CardTitle>
                  <CardDescription>
                    Most used features across the platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Event Creation</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full w-[92%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">92%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">QR Code Check-in</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full w-[87%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">87%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Certificate Generation</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full w-[78%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">78%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Analytics Dashboard</span>
                      <div className="flex items-center gap-3 flex-1 mx-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full w-[65%]" />
                        </div>
                        <span className="text-sm font-medium w-10 text-right">65%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Generate Reports</CardTitle>
                <CardDescription>
                  Create custom reports for system analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Building2 className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="font-semibold">Organization Report</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Detailed performance metrics for all organizations
                    </p>
                    <Button className="w-full" onClick={() => exportReport("pdf")}>
                      Generate Report
                    </Button>
                  </Card>

                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Users className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="font-semibold">User Analytics</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      User engagement and activity analysis
                    </p>
                    <Button className="w-full" onClick={() => exportReport("csv")}>
                      Generate Report
                    </Button>
                  </Card>

                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <BarChart3 className="h-6 w-6 text-purple-600" />
                      </div>
                      <h3 className="font-semibold">System Performance</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      System health and performance metrics
                    </p>
                    <Button className="w-full" onClick={() => exportReport("pdf")}>
                      Generate Report
                    </Button>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
