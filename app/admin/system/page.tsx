"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Settings, 
  Database, 
  Shield, 
  Mail, 
  Bell, 
  Download, 
  Upload, 
  Server, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw
} from "lucide-react"
import { Navbar } from "@/components/navbar"

// Mock system data
const systemStats = {
  uptime: "15 days, 8 hours",
  totalUsers: 1247,
  totalEvents: 89,
  totalOrganizations: 12
}

const recentActivities = [
  { id: 1, action: "Database backup completed", time: "2 hours ago", type: "success" },
  { id: 2, action: "Email service restarted", time: "4 hours ago", type: "warning" },
  { id: 3, action: "New user registration spike detected", time: "6 hours ago", type: "info" },
  { id: 4, action: "System update installed", time: "1 day ago", type: "success" },
  { id: 5, action: "SSL certificate renewed", time: "2 days ago", type: "success" }
]

export default function AdminSystem() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    systemAlerts: true,
    userRegistration: true,
    eventCreation: false
  })

  const [emailSettings, setEmailSettings] = useState({
    smtpServer: "smtp.college.edu",
    smtpPort: "587",
    username: "system@college.edu",
    encryption: "TLS"
  })

  const handleBackupDatabase = () => {
    alert("Database backup initiated. This may take several minutes.")
  }

  const handleExportData = () => {
    alert("Data export started. You will receive an email when complete.")
  }

  const handleSystemRestart = () => {
    if (confirm("Are you sure you want to restart the system? This will temporarily interrupt service.")) {
      alert("System restart scheduled. Users will be notified.")
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Activity className="h-4 w-4 text-blue-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">System Management</h1>
            <p className="text-gray-600 mt-2">Monitor and configure system settings</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-green-100 text-green-800">System Online</Badge>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Users</p>
                  <p className="text-3xl font-bold">{systemStats.totalUsers.toLocaleString()}</p>
                </div>
                <Server className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">System Uptime</p>
                  <p className="text-xl font-bold">{systemStats.uptime}</p>
                </div>
                <Activity className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Total Events</p>
                  <p className="text-3xl font-bold">{systemStats.totalEvents}</p>
                </div>
                <Database className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Organizations</p>
                  <p className="text-3xl font-bold">{systemStats.totalOrganizations}</p>
                </div>
                <Shield className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="settings">General Settings</TabsTrigger>
            <TabsTrigger value="email">Email Config</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="backup">Backup & Data</TabsTrigger>
            <TabsTrigger value="activity">System Activity</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Configuration</CardTitle>
                  <CardDescription>Basic system settings and preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="system-name">System Name</Label>
                    <Input id="system-name" defaultValue="Eventflow Management System" />
                  </div>
                  <div>
                    <Label htmlFor="admin-email">Administrator Email</Label>
                    <Input id="admin-email" defaultValue="admin@college.edu" />
                  </div>
                  <div>
                    <Label htmlFor="timezone">System Timezone</Label>
                    <Input id="timezone" defaultValue="UTC-5 (Eastern Standard Time)" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="maintenance-mode" />
                    <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                  </div>
                  <Button>Save Settings</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Configure security and access controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                    <Input id="session-timeout" type="number" defaultValue="60" />
                  </div>
                  <div>
                    <Label htmlFor="password-policy">Minimum Password Length</Label>
                    <Input id="password-policy" type="number" defaultValue="8" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="two-factor" defaultChecked />
                    <Label htmlFor="two-factor">Require Two-Factor Authentication</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="login-attempts" defaultChecked />
                    <Label htmlFor="login-attempts">Limit Login Attempts</Label>
                  </div>
                  <Button>Update Security</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Email Configuration */}
          <TabsContent value="email">
            <Card>
              <CardHeader>
                <CardTitle>Email Configuration</CardTitle>
                <CardDescription>Configure SMTP settings for system emails</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="smtp-server">SMTP Server</Label>
                    <Input 
                      id="smtp-server" 
                      value={emailSettings.smtpServer}
                      onChange={(e) => setEmailSettings({...emailSettings, smtpServer: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp-port">SMTP Port</Label>
                    <Input 
                      id="smtp-port" 
                      value={emailSettings.smtpPort}
                      onChange={(e) => setEmailSettings({...emailSettings, smtpPort: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp-username">Username</Label>
                    <Input 
                      id="smtp-username" 
                      value={emailSettings.username}
                      onChange={(e) => setEmailSettings({...emailSettings, username: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp-encryption">Encryption</Label>
                    <Input 
                      id="smtp-encryption" 
                      value={emailSettings.encryption}
                      onChange={(e) => setEmailSettings({...emailSettings, encryption: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email-template">Default Email Template</Label>
                  <Textarea 
                    id="email-template" 
                    placeholder="Enter default email template..."
                    rows={4}
                  />
                </div>
                <div className="flex space-x-2">
                  <Button>Save Configuration</Button>
                  <Button variant="outline">Test Connection</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure system notifications and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive system alerts via email</p>
                    </div>
                    <Switch 
                      id="email-notifications"
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sms-notifications">SMS Notifications</Label>
                      <p className="text-sm text-gray-500">Receive critical alerts via SMS</p>
                    </div>
                    <Switch 
                      id="sms-notifications"
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="system-alerts">System Alerts</Label>
                      <p className="text-sm text-gray-500">Server errors and maintenance notifications</p>
                    </div>
                    <Switch 
                      id="system-alerts"
                      checked={notifications.systemAlerts}
                      onCheckedChange={(checked) => setNotifications({...notifications, systemAlerts: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="user-registration">User Registration</Label>
                      <p className="text-sm text-gray-500">New user registration notifications</p>
                    </div>
                    <Switch 
                      id="user-registration"
                      checked={notifications.userRegistration}
                      onCheckedChange={(checked) => setNotifications({...notifications, userRegistration: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="event-creation">Event Creation</Label>
                      <p className="text-sm text-gray-500">New event creation notifications</p>
                    </div>
                    <Switch 
                      id="event-creation"
                      checked={notifications.eventCreation}
                      onCheckedChange={(checked) => setNotifications({...notifications, eventCreation: checked})}
                    />
                  </div>
                </div>
                
                <Button>Save Notification Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Backup & Data */}
          <TabsContent value="backup">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Database Backup</CardTitle>
                  <CardDescription>Manage database backups and restoration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Last Backup</Label>
                    <p className="text-sm text-gray-600">January 15, 2025 at 3:00 AM</p>
                  </div>
                  <div>
                    <Label>Backup Schedule</Label>
                    <p className="text-sm text-gray-600">Daily at 3:00 AM</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="auto-backup" defaultChecked />
                    <Label htmlFor="auto-backup">Automatic Backups</Label>
                  </div>
                  <div className="space-y-2">
                    <Button onClick={handleBackupDatabase} className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Create Backup Now
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Restore from Backup
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Management</CardTitle>
                  <CardDescription>Export and import system data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Export Options</Label>
                    <div className="mt-2 space-y-2">
                      <Button variant="outline" className="w-full" onClick={handleExportData}>
                        Export All Users
                      </Button>
                      <Button variant="outline" className="w-full" onClick={handleExportData}>
                        Export All Events
                      </Button>
                      <Button variant="outline" className="w-full" onClick={handleExportData}>
                        Export System Logs
                      </Button>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <Label>System Maintenance</Label>
                    <div className="mt-2">
                      <Button 
                        variant="destructive" 
                        className="w-full"
                        onClick={handleSystemRestart}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Restart System
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Activity */}
          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle>Recent System Activity</CardTitle>
                <CardDescription>Monitor recent system events and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <Button variant="outline" className="w-full">
                    View All Activity Logs
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
