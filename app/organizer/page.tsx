"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Plus, Calendar, Users, QrCode, Award, MoreHorizontal, Eye, Send, Download } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { CreateEventDialog } from "@/components/create-event-dialog"
import { QRCodeDialog } from "@/components/qr-code-dialog"

// Organization-specific mock data
const organizationData = {
  "cs-dept": {
    name: "Computer Science Department",
    events: [
      {
        id: 1,
        title: "Advanced React Workshop",
        date: "2025-01-15",
        time: "10:00 AM",
        location: "Lab 301",
        registrations: 45,
        attended: 38,
        status: "completed",
        description: "Deep dive into React hooks, context, and performance optimization",
        certificates: 38,
      },
      {
        id: 2,
        title: "Data Structures & Algorithms",
        date: "2025-01-20",
        time: "2:00 PM",
        location: "Main Auditorium",
        registrations: 67,
        attended: 0,
        status: "upcoming",
        description: "Comprehensive guide to DSA for competitive programming",
        certificates: 0,
      },
      {
        id: 3,
        title: "Web Development Bootcamp",
        date: "2025-01-25",
        time: "1:00 PM",
        location: "Computer Lab",
        registrations: 32,
        attended: 28,
        status: "completed",
        description: "Full-stack web development with modern frameworks",
        certificates: 28,
      },
    ],
  },
  "tech-club": {
    name: "Technology Club",
    events: [
      {
        id: 1,
        title: "AI/ML Fundamentals Seminar",
        date: "2025-01-18",
        time: "11:00 AM",
        location: "Tech Lab",
        registrations: 52,
        attended: 45,
        status: "completed",
        description: "Introduction to Artificial Intelligence and Machine Learning",
        certificates: 45,
      },
      {
        id: 2,
        title: "Cloud Computing Workshop",
        date: "2025-01-22",
        time: "3:00 PM",
        location: "Conference Room",
        registrations: 38,
        attended: 0,
        status: "upcoming",
        description: "Hands-on experience with AWS and Azure platforms",
        certificates: 0,
      },
      {
        id: 3,
        title: "Cybersecurity Bootcamp",
        date: "2025-01-28",
        time: "9:00 AM",
        location: "Security Lab",
        registrations: 29,
        attended: 22,
        status: "ongoing",
        description: "Learn ethical hacking and cybersecurity fundamentals",
        certificates: 0,
      },
    ],
  },
  "robotics-club": {
    name: "Robotics Society",
    events: [
      {
        id: 1,
        title: "Arduino Programming Workshop",
        date: "2025-01-16",
        time: "9:00 AM",
        location: "Robotics Lab",
        registrations: 35,
        attended: 32,
        status: "completed",
        description: "Learn Arduino programming and sensor integration",
        certificates: 32,
      },
      {
        id: 2,
        title: "Robotics Competition 2025",
        date: "2025-01-28",
        time: "10:00 AM",
        location: "Main Ground",
        registrations: 24,
        attended: 18,
        status: "ongoing",
        description: "Annual robotics competition with exciting challenges",
        certificates: 0,
      },
      {
        id: 3,
        title: "3D Printing Workshop",
        date: "2025-02-02",
        time: "2:00 PM",
        location: "Maker Space",
        registrations: 18,
        attended: 0,
        status: "upcoming",
        description: "Learn 3D modeling and printing techniques",
        certificates: 0,
      },
    ],
  },
  "ai-club": {
    name: "AI/ML Club",
    events: [
      {
        id: 1,
        title: "Deep Learning Fundamentals",
        date: "2025-01-14",
        time: "2:00 PM",
        location: "AI Lab",
        registrations: 28,
        attended: 25,
        status: "completed",
        description: "Introduction to neural networks and deep learning",
        certificates: 25,
      },
      {
        id: 2,
        title: "Computer Vision Workshop",
        date: "2025-01-24",
        time: "1:00 PM",
        location: "AI Lab",
        registrations: 22,
        attended: 0,
        status: "upcoming",
        description: "Image processing and computer vision techniques",
        certificates: 0,
      },
      {
        id: 3,
        title: "Natural Language Processing",
        date: "2025-01-30",
        time: "11:00 AM",
        location: "AI Lab",
        registrations: 19,
        attended: 15,
        status: "ongoing",
        description: "Text processing and language model development",
        certificates: 0,
      },
    ],
  },
  "placement-cell": {
    name: "Placement Cell",
    events: [
      {
        id: 1,
        title: "Tech Career Fair 2025",
        date: "2025-01-17",
        time: "9:00 AM",
        location: "Sports Complex",
        registrations: 120,
        attended: 95,
        status: "completed",
        description: "Annual career fair with top tech companies",
        certificates: 95,
      },
      {
        id: 2,
        title: "Interview Preparation Workshop",
        date: "2025-01-26",
        time: "11:00 AM",
        location: "Seminar Hall",
        registrations: 85,
        attended: 0,
        status: "upcoming",
        description: "Technical and HR interview preparation session",
        certificates: 0,
      },
      {
        id: 3,
        title: "Resume Building Session",
        date: "2025-02-05",
        time: "3:00 PM",
        location: "Conference Room",
        registrations: 67,
        attended: 58,
        status: "completed",
        description: "Professional resume writing and portfolio development",
        certificates: 58,
      },
    ],
  },
  "student-council": {
    name: "Student Council",
    events: [
      {
        id: 1,
        title: "Leadership Development Program",
        date: "2025-01-19",
        time: "10:00 AM",
        location: "Council Hall",
        registrations: 40,
        attended: 35,
        status: "completed",
        description: "Develop leadership skills and team management",
        certificates: 35,
      },
      {
        id: 2,
        title: "Student Orientation 2025",
        date: "2025-01-30",
        time: "9:00 AM",
        location: "Main Auditorium",
        registrations: 150,
        attended: 0,
        status: "upcoming",
        description: "Welcome session for new students",
        certificates: 0,
      },
      {
        id: 3,
        title: "Community Service Drive",
        date: "2025-02-08",
        time: "8:00 AM",
        location: "Campus Grounds",
        registrations: 75,
        attended: 62,
        status: "ongoing",
        description: "Campus cleanup and community service activities",
        certificates: 0,
      },
    ],
  },
  "business-club": {
    name: "Business Club",
    events: [
      {
        id: 1,
        title: "Entrepreneurship Summit 2025",
        date: "2025-01-22",
        time: "9:00 AM",
        location: "Business Auditorium",
        registrations: 85,
        attended: 78,
        status: "completed",
        description: "Learn from successful entrepreneurs and startup founders",
        certificates: 78,
      },
      {
        id: 2,
        title: "Finance & Investment Workshop",
        date: "2025-01-28",
        time: "2:00 PM",
        location: "Finance Lab",
        registrations: 65,
        attended: 0,
        status: "upcoming",
        description: "Personal finance management and investment strategies",
        certificates: 0,
      },
      {
        id: 3,
        title: "Marketing Strategy Seminar",
        date: "2025-02-03",
        time: "11:00 AM",
        location: "Marketing Hall",
        registrations: 42,
        attended: 38,
        status: "completed",
        description: "Digital marketing trends and customer acquisition strategies",
        certificates: 38,
      },
    ],
  },
  "design-society": {
    name: "Design Society",
    events: [
      {
        id: 1,
        title: "UI/UX Design Workshop",
        date: "2025-01-20",
        time: "10:00 AM",
        location: "Design Studio",
        registrations: 35,
        attended: 32,
        status: "completed",
        description: "Learn modern UI/UX design principles and tools",
        certificates: 32,
      },
      {
        id: 2,
        title: "Graphic Design Masterclass",
        date: "2025-01-27",
        time: "1:00 PM",
        location: "Creative Lab",
        registrations: 28,
        attended: 0,
        status: "upcoming",
        description: "Advanced graphic design techniques using Adobe Creative Suite",
        certificates: 0,
      },
      {
        id: 3,
        title: "Design Thinking Workshop",
        date: "2025-02-01",
        time: "3:00 PM",
        location: "Innovation Hub",
        registrations: 22,
        attended: 19,
        status: "ongoing",
        description: "Human-centered design approach to problem solving",
        certificates: 0,
      },
    ],
  },
}

export default function OrganizerDashboard() {
  const searchParams = useSearchParams()
  const [orgId, setOrgId] = useState("")
  const [createEventOpen, setCreateEventOpen] = useState(false)
  const [qrCodeOpen, setQrCodeOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [events, setEvents] = useState<any[]>([])
  const [showEventDetails, setShowEventDetails] = useState<any>(null)
  const [showEventReport, setShowEventReport] = useState<any>(null)

  useEffect(() => {
    const org = searchParams.get("org")
    if (org) {
      setOrgId(org)
    }
  }, [searchParams])

  useEffect(() => {
    // Initialize with mock data and load any saved events
    const currentOrgData = organizationData[orgId as keyof typeof organizationData] || organizationData["cs-dept"]
    const savedEvents = localStorage.getItem(`events_${orgId}`)
    if (savedEvents) {
      const parsedEvents = JSON.parse(savedEvents)
      setEvents([...currentOrgData.events, ...parsedEvents])
    } else {
      setEvents(currentOrgData.events)
    }
  }, [orgId])

  // Get organization-specific data
  const currentOrgData = organizationData[orgId as keyof typeof organizationData] || organizationData["cs-dept"]
  const mockEvents = events

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "ongoing":
        return "bg-blue-100 text-blue-800"
      case "upcoming":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleViewQR = (event: any) => {
    setSelectedEvent(event)
    setQrCodeOpen(true)
  }

  const handleViewDetails = (event: any) => {
    setShowEventDetails(event)
  }

  const handleExportData = (event: any) => {
    // Create CSV data for the event
    const csvData = [
      ['Event Title', 'Date', 'Location', 'Total Registrations', 'Attendance', 'Certificates Issued'],
      [event.title, event.date, event.location, event.registrations, event.attended, event.certificates]
    ]
    
    // Convert to CSV string
    const csvString = csvData.map(row => row.join(',')).join('\n')
    
    // Create and download the file
    const blob = new Blob([csvString], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${event.title.replace(/\s+/g, '_')}_export.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  const handleViewReport = (event: any) => {
    setShowEventReport(event)
  }

  const handleCreateEvent = (eventData: any) => {
    const newEvent = {
      id: Date.now(),
      title: eventData.title,
      date: eventData.date,
      time: eventData.time,
      location: eventData.location,
      description: eventData.description,
      formFields: eventData.formFields,
      registrations: 0,
      attended: 0,
      status: "upcoming",
      certificates: 0,
      registered: false,
      organizer: currentOrgData.name,
      capacity: 50, // Default capacity
      registered_count: 0,
      tags: ["Custom Event"],
    }
    
    const updatedEvents = [...events, newEvent]
    setEvents(updatedEvents)
    
    // Save to localStorage for persistence
    const userCreatedEvents = updatedEvents.filter(e => !currentOrgData.events.find(orig => orig.id === e.id))
    localStorage.setItem(`events_${orgId}`, JSON.stringify(userCreatedEvents))
    
    setCreateEventOpen(false)
  }

  const totalRegistrations = mockEvents.reduce((sum, event) => sum + event.registrations, 0)
  const totalAttended = mockEvents.reduce((sum, event) => sum + event.attended, 0)
  const totalCertificates = mockEvents.reduce((sum, event) => sum + event.certificates, 0)
  const attendanceRate = totalRegistrations > 0 ? Math.round((totalAttended / totalRegistrations) * 100) : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="organizer" organizationName={currentOrgData.name} organizationId={orgId} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Organizer Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage events for {currentOrgData.name}</p>
          </div>
          <Button onClick={() => setCreateEventOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </div>

        {/* Stats Cards - Now Colorful */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Events</p>
                  <p className="text-3xl font-bold">{mockEvents.length}</p>
                  <p className="text-xs text-blue-200 mt-1">
                    {mockEvents.filter((e) => e.status === "upcoming").length} upcoming events
                  </p>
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
                  <p className="text-3xl font-bold">{totalRegistrations}</p>
                  <p className="text-xs text-green-200 mt-1">Across all events</p>
                </div>
                <Users className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Attendance Rate</p>
                  <p className="text-3xl font-bold">{attendanceRate}%</p>
                  <p className="text-xs text-purple-200 mt-1">{totalAttended} total attendees</p>
                </div>
                <QrCode className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Certificates Issued</p>
                  <p className="text-3xl font-bold">{totalCertificates}</p>
                  <p className="text-xs text-orange-200 mt-1">Auto-generated</p>
                </div>
                <Award className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Events List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Events</CardTitle>
            <CardDescription>Manage and track your event performance</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All Events</TabsTrigger>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4 mt-6">
                {mockEvents.map((event) => (
                  <Card key={event.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{event.title}</h3>
                            <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                          </div>
                          <p className="text-gray-600 mb-3">{event.description}</p>
                          <div className="flex items-center gap-6 text-sm text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(event.date).toLocaleDateString()} at {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {event.registrations} registered
                            </span>
                            {event.attended > 0 && (
                              <span className="flex items-center gap-1">
                                <QrCode className="h-4 w-4" />
                                {event.attended} attended
                              </span>
                            )}
                            {event.certificates > 0 && (
                              <span className="flex items-center gap-1">
                                <Award className="h-4 w-4" />
                                {event.certificates} certificates
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">Location: {event.location}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(event)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleViewQR(event)}>
                            <QrCode className="h-4 w-4 mr-2" />
                            QR Code
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="upcoming" className="space-y-4 mt-6">
                {mockEvents
                  .filter((event) => event.status === "upcoming")
                  .map((event) => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{event.title}</h3>
                              <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{event.description}</p>
                            <div className="flex items-center gap-6 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {new Date(event.date).toLocaleDateString()} at {event.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {event.registrations} registered
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleViewQR(event)}>
                              <QrCode className="h-4 w-4 mr-2" />
                              QR Code
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>

              <TabsContent value="ongoing" className="space-y-4 mt-6">
                {mockEvents
                  .filter((event) => event.status === "ongoing")
                  .map((event) => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow border-blue-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{event.title}</h3>
                              <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{event.description}</p>
                            <div className="flex items-center gap-6 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {event.registrations} registered
                              </span>
                              <span className="flex items-center gap-1">
                                <QrCode className="h-4 w-4" />
                                {event.attended} checked in
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              Live View
                            </Button>
                            <Button variant="outline" size="sm">
                              Finalize Event
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4 mt-6">
                {mockEvents
                  .filter((event) => event.status === "completed")
                  .map((event) => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{event.title}</h3>
                              <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{event.description}</p>
                            <div className="flex items-center gap-6 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {new Date(event.date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {event.attended}/{event.registrations} attended
                              </span>
                              <span className="flex items-center gap-1">
                                <Award className="h-4 w-4" />
                                {event.certificates} certificates issued
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleExportData(event)}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Export Data
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleViewReport(event)}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Report
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <CreateEventDialog 
        open={createEventOpen} 
        onOpenChange={setCreateEventOpen} 
        onEventCreate={handleCreateEvent}
      />
      <QRCodeDialog open={qrCodeOpen} onOpenChange={setQrCodeOpen} event={selectedEvent} />
      
      {/* Event Details Dialog */}
      {showEventDetails && (
        <Dialog open={!!showEventDetails} onOpenChange={() => setShowEventDetails(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{showEventDetails.title}</DialogTitle>
              <DialogDescription>Event Details and Statistics</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Event Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <p>{new Date(showEventDetails.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <p>{showEventDetails.time}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <p>{showEventDetails.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <p className="capitalize">{showEventDetails.status}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-sm text-gray-600">{showEventDetails.description}</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Statistics</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <p className="text-2xl font-bold text-blue-600">{showEventDetails.registrations}</p>
                    <p className="text-gray-500">Registered</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded">
                    <p className="text-2xl font-bold text-green-600">{showEventDetails.attended}</p>
                    <p className="text-gray-500">Attended</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded">
                    <p className="text-2xl font-bold text-purple-600">{showEventDetails.certificates}</p>
                    <p className="text-gray-500">Certificates</p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Event Report Dialog */}
      {showEventReport && (
        <Dialog open={!!showEventReport} onOpenChange={() => setShowEventReport(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Event Report: {showEventReport.title}
              </DialogTitle>
              <DialogDescription>Comprehensive event statistics and performance metrics</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Event Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-3 text-gray-800">Event Summary</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <p className="font-medium">{new Date(showEventReport.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <p className="font-medium">{showEventReport.time}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <p className="font-medium">{showEventReport.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <Badge className="bg-green-100 text-green-800">{showEventReport.status}</Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-gray-500">Description:</span>
                  <p className="font-medium mt-1">{showEventReport.description}</p>
                </div>
              </div>

              {/* Key Metrics */}
              <div>
                <h4 className="font-semibold mb-4 text-gray-800">Performance Metrics</h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{showEventReport.registrations}</p>
                    <p className="text-sm text-gray-600">Total Registrations</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{showEventReport.attended}</p>
                    <p className="text-sm text-gray-600">Attendance</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Award className="h-6 w-6 text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{showEventReport.certificates}</p>
                    <p className="text-sm text-gray-600">Certificates Issued</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="h-6 w-6 text-orange-600" />
                    </div>
                    <p className="text-2xl font-bold text-orange-600">
                      {showEventReport.registrations > 0 ? Math.round((showEventReport.attended / showEventReport.registrations) * 100) : 0}%
                    </p>
                    <p className="text-sm text-gray-600">Attendance Rate</p>
                  </div>
                </div>
              </div>

              {/* Additional Insights */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-3 text-gray-800">Event Insights</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Registration Success Rate:</span>
                    <span className="font-medium">
                      {showEventReport.registrations > 0 ? '100%' : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">No-Show Rate:</span>
                    <span className="font-medium">
                      {showEventReport.registrations > 0 ? 
                        Math.round(((showEventReport.registrations - showEventReport.attended) / showEventReport.registrations) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certificate Completion Rate:</span>
                    <span className="font-medium">
                      {showEventReport.attended > 0 ? 
                        Math.round((showEventReport.certificates / showEventReport.attended) * 100) : 0}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button 
                  variant="outline" 
                  onClick={() => handleExportData(showEventReport)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button onClick={() => setShowEventReport(null)}>
                  Close Report
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
