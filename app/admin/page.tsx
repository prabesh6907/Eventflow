"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, Building2, Activity, Edit, Eye, Shield, BarChart3 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Mock data for organizations and their credentials
const organizationsData = [
  {
    id: "cs-dept",
    name: "Computer Science Department",
    username: "cs_org",
    password: "cs2025",
    totalEvents: 12,
    totalUsers: 156,
    status: "active",
    createdDate: "2024-01-15",
  },
  {
    id: "tech-club",
    name: "Technology Club",
    username: "tech_org",
    password: "tech2025",
    totalEvents: 8,
    totalUsers: 89,
    status: "active",
    createdDate: "2024-02-20",
  },
  {
    id: "robotics-club",
    name: "Robotics Society",
    username: "robot_org",
    password: "robot2025",
    totalEvents: 6,
    totalUsers: 45,
    status: "active",
    createdDate: "2024-03-10",
  },
  {
    id: "ai-club",
    name: "AI/ML Club",
    username: "ai_org",
    password: "ai2025",
    totalEvents: 4,
    totalUsers: 32,
    status: "active",
    createdDate: "2024-04-05",
  },
  {
    id: "placement-cell",
    name: "Placement Cell",
    username: "place_org",
    password: "place2025",
    totalEvents: 15,
    totalUsers: 234,
    status: "active",
    createdDate: "2024-01-01",
  },
  {
    id: "student-council",
    name: "Student Council",
    username: "council_org",
    password: "council2025",
    totalEvents: 10,
    totalUsers: 78,
    status: "active",
    createdDate: "2024-02-15",
  },
]

export default function AdminDashboard() {
  const [organizations, setOrganizations] = useState(organizationsData)
  const [showOrgDetails, setShowOrgDetails] = useState<any>(null)

  const handleViewDetails = (org: any) => {
    setShowOrgDetails(org)
  }

  const totalOrganizations = organizations.length
  const totalEvents = organizations.reduce((sum, org) => sum + org.totalEvents, 0)
  const totalUsers = organizations.reduce((sum, org) => sum + org.totalUsers, 0)
  const activeOrganizations = organizations.filter((org) => org.status === "active").length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" organizationName="System Administration" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage organizations, users, and system settings</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Organizations</p>
                  <p className="text-3xl font-bold">{totalOrganizations}</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Events</p>
                  <p className="text-3xl font-bold">{totalEvents}</p>
                </div>
                <Activity className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Total Users</p>
                  <p className="text-3xl font-bold">{totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Active Organizations</p>
                  <p className="text-3xl font-bold">{activeOrganizations}</p>
                </div>
                <Shield className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="organizations" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="organizations">Organizations</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="organizations" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Management</CardTitle>
                <CardDescription>Manage organizations and their access credentials</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {organizations.map((org) => (
                    <Card key={org.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{org.name}</h3>
                              <Badge className="bg-green-100 text-green-800">{org.status}</Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                              <div>
                                <span className="font-medium">Events:</span> {org.totalEvents}
                              </div>
                              <div>
                                <span className="font-medium">Users:</span> {org.totalUsers}
                              </div>
                              <div>
                                <span className="font-medium">Created:</span>{" "}
                                {new Date(org.createdDate).toLocaleDateString()}
                              </div>
                              <div>
                                <span className="font-medium">ID:</span> {org.id}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleViewDetails(org)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
                <CardDescription>Configure system-wide settings and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="systemName">System Name</Label>
                    <Input id="systemName" defaultValue="Eventflow Platform" />
                  </div>
                  <div>
                    <Label htmlFor="adminEmail">Admin Email</Label>
                    <Input id="adminEmail" type="email" defaultValue="admin@eventflow.com" />
                  </div>
                  <div>
                    <Label htmlFor="maxEvents">Max Events per Organization</Label>
                    <Input id="maxEvents" type="number" defaultValue="50" />
                  </div>
                  <Button>Save Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Organization Details Dialog */}
      {showOrgDetails && (
        <Dialog open={!!showOrgDetails} onOpenChange={() => setShowOrgDetails(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{showOrgDetails.name}</DialogTitle>
              <DialogDescription>Organization Details and Statistics</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Organization Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Organization ID:</span>
                    <p>{showOrgDetails.id}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="capitalize">{showOrgDetails.status}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Created Date:</span>
                    <p>{new Date(showOrgDetails.createdDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Total Events:</span>
                    <p>{showOrgDetails.totalEvents}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Statistics</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <p className="text-2xl font-bold text-blue-600">{showOrgDetails.totalEvents}</p>
                    <p className="text-gray-500">Events</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded">
                    <p className="text-2xl font-bold text-green-600">{showOrgDetails.totalUsers}</p>
                    <p className="text-gray-500">Users</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded">
                    <p className="text-2xl font-bold text-purple-600">{showOrgDetails.status === 'active' ? 'Active' : 'Inactive'}</p>
                    <p className="text-gray-500">Status</p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
