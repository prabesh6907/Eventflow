"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, Building2, Activity, Plus, Edit, Eye, Key, Shield, BarChart3 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  const [selectedOrg, setSelectedOrg] = useState<any>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isCredentialsDialogOpen, setIsCredentialsDialogOpen] = useState(false)
  const [newOrgName, setNewOrgName] = useState("")

  const generateCredentials = (orgName: string) => {
    const username = orgName.toLowerCase().replace(/\s+/g, "_").substring(0, 10) + "_org"
    const password = orgName.toLowerCase().replace(/\s+/g, "") + "2025"
    return { username, password }
  }

  const handleCreateOrganization = () => {
    if (!newOrgName.trim()) return

    const credentials = generateCredentials(newOrgName)
    const newOrg = {
      id: newOrgName.toLowerCase().replace(/\s+/g, "-"),
      name: newOrgName,
      username: credentials.username,
      password: credentials.password,
      totalEvents: 0,
      totalUsers: 0,
      status: "active",
      createdDate: new Date().toISOString().split("T")[0],
    }

    setOrganizations([...organizations, newOrg])
    setNewOrgName("")
    setIsCreateDialogOpen(false)
  }

  const handleViewCredentials = (org: any) => {
    setSelectedOrg(org)
    setIsCredentialsDialogOpen(true)
  }

  const handleUpdateCredentials = (orgId: string, newUsername: string, newPassword: string) => {
    setOrganizations(
      organizations.map((org) => (org.id === orgId ? { ...org, username: newUsername, password: newPassword } : org)),
    )
  }

  const totalOrganizations = organizations.length
  const totalEvents = organizations.reduce((sum, org) => sum + org.totalEvents, 0)
  const totalUsers = organizations.reduce((sum, org) => sum + org.totalUsers, 0)
  const activeOrganizations = organizations.filter((org) => org.status === "active").length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" organizationName="System Administration" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage organizations, users, and system settings</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Organization
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Organization</DialogTitle>
                <DialogDescription>
                  Add a new organization to the system. Credentials will be auto-generated.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="orgName">Organization Name</Label>
                  <Input
                    id="orgName"
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="Enter organization name"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateOrganization}>Create Organization</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="organizations">Organizations</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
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
                            <Button variant="outline" size="sm" onClick={() => handleViewCredentials(org)}>
                              <Key className="h-4 w-4 mr-2" />
                              Credentials
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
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

          <TabsContent value="users" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage system users and their permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">User management features will be implemented here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>System Analytics</CardTitle>
                <CardDescription>View system-wide statistics and performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">Analytics dashboard will be displayed here</p>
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

      {/* Credentials Dialog */}
      <Dialog open={isCredentialsDialogOpen} onOpenChange={setIsCredentialsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Organization Credentials</DialogTitle>
            <DialogDescription>View and manage login credentials for {selectedOrg?.name}</DialogDescription>
          </DialogHeader>
          {selectedOrg && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  defaultValue={selectedOrg.username}
                  onChange={(e) => setSelectedOrg({ ...selectedOrg, username: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  defaultValue={selectedOrg.password}
                  onChange={(e) => setSelectedOrg({ ...selectedOrg, password: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCredentialsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    handleUpdateCredentials(selectedOrg.id, selectedOrg.username, selectedOrg.password)
                    setIsCredentialsDialogOpen(false)
                  }}
                >
                  Update Credentials
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
