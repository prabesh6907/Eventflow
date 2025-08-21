"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Calendar, Users, QrCode, Award, Search, MapPin, Clock, BookOpen, CheckCircle, AlertCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { QRScannerDialog } from "@/components/qr-scanner-dialog"

// Organization-specific events data
const organizationEvents = {
  "cs-dept": {
    name: "Computer Science Department",
    events: [
      {
        id: 1,
        title: "Advanced React Workshop",
        date: "2025-01-15",
        time: "10:00 AM",
        location: "Lab 301",
        organizer: "Dr. Smith",
        status: "upcoming",
        registered: true,
        description: "Deep dive into React hooks, context, and performance optimization",
        capacity: 50,
        registered_count: 45,
        tags: ["Workshop", "React", "Frontend"],
        formFields: [
          { id: "1", type: "text", label: "Full Name", required: true },
          { id: "2", type: "email", label: "Email Address", required: true },
          { id: "3", type: "text", label: "Phone Number", required: true },
          { id: "4", type: "select", label: "Experience Level", required: true, options: ["Beginner", "Intermediate", "Advanced"] },
        ],
      },
      {
        id: 2,
        title: "Data Structures & Algorithms",
        date: "2025-01-20",
        time: "2:00 PM",
        location: "Main Auditorium",
        organizer: "Prof. Johnson",
        status: "upcoming",
        registered: false,
        description: "Comprehensive guide to DSA for competitive programming",
        capacity: 80,
        registered_count: 67,
        tags: ["Seminar", "DSA", "Programming"],
        formFields: [
          { id: "1", type: "text", label: "Full Name", required: true },
          { id: "2", type: "email", label: "Email Address", required: true },
          { id: "3", type: "text", label: "Student ID", required: true },
          { id: "4", type: "select", label: "Year of Study", required: true, options: ["1st Year", "2nd Year", "3rd Year", "4th Year"] },
          { id: "5", type: "text", label: "Programming Experience (Years)", required: false },
        ],
      },
      {
        id: 3,
        title: "Web Development Bootcamp",
        date: "2025-01-10",
        time: "1:00 PM",
        location: "Computer Lab",
        organizer: "Dr. Wilson",
        status: "completed",
        registered: true,
        attended: true,
        description: "Full-stack web development with modern frameworks",
        capacity: 40,
        registered_count: 32,
        tags: ["Bootcamp", "Web Dev", "Full Stack"],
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
        organizer: "Tech Club Team",
        status: "upcoming",
        registered: true,
        description: "Introduction to Artificial Intelligence and Machine Learning",
        capacity: 60,
        registered_count: 52,
        tags: ["AI", "ML", "Seminar"],
      },
      {
        id: 2,
        title: "Cloud Computing Workshop",
        date: "2025-01-22",
        time: "3:00 PM",
        location: "Conference Room",
        organizer: "Tech Club Team",
        status: "upcoming",
        registered: false,
        description: "Hands-on experience with AWS and Azure platforms",
        capacity: 45,
        registered_count: 38,
        tags: ["Cloud", "AWS", "Azure"],
        formFields: [
          { id: "1", type: "text", label: "Full Name", required: true },
          { id: "2", type: "email", label: "Email Address", required: true },
          { id: "3", type: "text", label: "Contact Number", required: true },
          { id: "4", type: "select", label: "Cloud Platform Experience", required: false, options: ["None", "Beginner", "Intermediate", "Advanced"] },
          { id: "5", type: "select", label: "Preferred Cloud Platform", required: false, options: ["AWS", "Azure", "Google Cloud", "No Preference"] },
        ],
      },
      {
        id: 3,
        title: "Cybersecurity Bootcamp",
        date: "2025-01-12",
        time: "9:00 AM",
        location: "Security Lab",
        organizer: "Security Expert",
        status: "completed",
        registered: true,
        attended: true,
        description: "Learn ethical hacking and cybersecurity fundamentals",
        capacity: 30,
        registered_count: 29,
        tags: ["Security", "Ethical Hacking"],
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
        organizer: "Robotics Team",
        status: "upcoming",
        registered: false,
        description: "Learn Arduino programming and sensor integration",
        capacity: 40,
        registered_count: 35,
        tags: ["Arduino", "Programming", "Hardware"],
      },
      {
        id: 2,
        title: "Robotics Competition 2025",
        date: "2025-01-28",
        time: "10:00 AM",
        location: "Main Ground",
        organizer: "Competition Committee",
        status: "upcoming",
        registered: true,
        description: "Annual robotics competition with exciting challenges",
        capacity: 30,
        registered_count: 24,
        tags: ["Competition", "Robotics"],
      },
      {
        id: 3,
        title: "3D Printing Workshop",
        date: "2025-01-08",
        time: "2:00 PM",
        location: "Maker Space",
        organizer: "Maker Team",
        status: "completed",
        registered: true,
        attended: false,
        description: "Learn 3D modeling and printing techniques",
        capacity: 25,
        registered_count: 18,
        tags: ["3D Printing", "Design"],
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
        organizer: "AI Club",
        status: "upcoming",
        registered: true,
        description: "Introduction to neural networks and deep learning",
        capacity: 35,
        registered_count: 28,
        tags: ["Deep Learning", "Neural Networks"],
      },
      {
        id: 2,
        title: "Computer Vision Workshop",
        date: "2025-01-24",
        time: "1:00 PM",
        location: "AI Lab",
        organizer: "Vision Team",
        status: "upcoming",
        registered: false,
        description: "Image processing and computer vision techniques",
        capacity: 30,
        registered_count: 22,
        tags: ["Computer Vision", "Image Processing"],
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
        organizer: "Placement Team",
        status: "upcoming",
        registered: true,
        description: "Annual career fair with top tech companies",
        capacity: 200,
        registered_count: 120,
        tags: ["Career Fair", "Jobs", "Networking"],
      },
      {
        id: 2,
        title: "Interview Preparation Workshop",
        date: "2025-01-26",
        time: "11:00 AM",
        location: "Seminar Hall",
        organizer: "HR Expert",
        status: "upcoming",
        registered: false,
        description: "Technical and HR interview preparation session",
        capacity: 100,
        registered_count: 85,
        tags: ["Interview", "Preparation", "Skills"],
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
        organizer: "Student Council",
        status: "upcoming",
        registered: false,
        description: "Develop leadership skills and team management",
        capacity: 50,
        registered_count: 40,
        tags: ["Leadership", "Development", "Skills"],
      },
      {
        id: 2,
        title: "Student Orientation 2025",
        date: "2025-01-30",
        time: "9:00 AM",
        location: "Main Auditorium",
        organizer: "Orientation Team",
        status: "upcoming",
        registered: true,
        description: "Welcome session for new students",
        capacity: 200,
        registered_count: 150,
        tags: ["Orientation", "Welcome", "Students"],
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
        organizer: "Business Club",
        status: "upcoming",
        registered: true,
        description: "Learn from successful entrepreneurs and startup founders",
        capacity: 100,
        registered_count: 85,
        tags: ["Entrepreneurship", "Business", "Startups"],
      },
      {
        id: 2,
        title: "Finance & Investment Workshop",
        date: "2025-01-28",
        time: "2:00 PM",
        location: "Finance Lab",
        organizer: "Finance Expert",
        status: "upcoming",
        registered: false,
        description: "Personal finance management and investment strategies",
        capacity: 60,
        registered_count: 45,
        tags: ["Finance", "Investment", "Money Management"],
      },
      {
        id: 3,
        title: "Marketing Strategy Seminar",
        date: "2025-01-15",
        time: "11:00 AM",
        location: "Marketing Hall",
        organizer: "Marketing Team",
        status: "completed",
        registered: true,
        attended: true,
        description: "Digital marketing trends and customer acquisition strategies",
        capacity: 50,
        registered_count: 42,
        tags: ["Marketing", "Digital", "Strategy"],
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
        organizer: "Design Society",
        status: "upcoming",
        registered: true,
        description: "Learn modern UI/UX design principles and tools",
        capacity: 40,
        registered_count: 35,
        tags: ["UI/UX", "Design", "User Experience"],
      },
      {
        id: 2,
        title: "Graphic Design Masterclass",
        date: "2025-01-27",
        time: "1:00 PM",
        location: "Creative Lab",
        organizer: "Creative Team",
        status: "upcoming",
        registered: false,
        description: "Advanced graphic design techniques using Adobe Creative Suite",
        capacity: 30,
        registered_count: 28,
        tags: ["Graphic Design", "Adobe", "Creative"],
      },
      {
        id: 3,
        title: "Design Thinking Workshop",
        date: "2025-01-12",
        time: "3:00 PM",
        location: "Innovation Hub",
        organizer: "Innovation Team",
        status: "completed",
        registered: true,
        attended: true,
        description: "Human-centered design approach to problem solving",
        capacity: 25,
        registered_count: 22,
        tags: ["Design Thinking", "Innovation", "Problem Solving"],
      },
    ],
  },
}

export default function ParticipantDashboard() {
  const searchParams = useSearchParams()
  const [orgId, setOrgId] = useState("")
  const [qrScannerOpen, setQrScannerOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [showEventDetails, setShowEventDetails] = useState<any>(null)
  const [showCertificate, setShowCertificate] = useState<any>(null)
  const [showRegistrationForm, setShowRegistrationForm] = useState<any>(null)
  const [registrationData, setRegistrationData] = useState<any>({})
  const [events, setEvents] = useState<any[]>([])

  useEffect(() => {
    const org = searchParams.get("org")
    if (org) {
      setOrgId(org)
    }
  }, [searchParams])

  useEffect(() => {
    // Initialize events with organization data
    const currentOrgData = organizationEvents[orgId as keyof typeof organizationEvents] || organizationEvents["cs-dept"]
    setEvents(currentOrgData.events)
  }, [orgId])

  // Get organization-specific data
  const currentOrgData = organizationEvents[orgId as keyof typeof organizationEvents] || organizationEvents["cs-dept"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleRegisterEvent = (event: any) => {
    setShowRegistrationForm(event)
    setRegistrationData({})
  }

  const handleSubmitRegistration = (event: any, formData: any) => {
    setEvents(prev => prev.map(e => 
      e.id === event.id 
        ? { ...e, registered: true, registered_count: e.registered_count + 1 }
        : e
    ))
    setShowRegistrationForm(null)
    setRegistrationData({})
    alert("Successfully registered for the event!")
  }

  const handleViewDetails = (event: any) => {
    setShowEventDetails(event)
  }

  const handleGetCertificate = (event: any) => {
    setShowCertificate(event)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "upcoming":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "registered" && event.registered) ||
      (selectedFilter === "upcoming" && event.status === "upcoming") ||
      (selectedFilter === "completed" && event.status === "completed")
    return matchesSearch && matchesFilter
  })

  const registeredEvents = events.filter((event) => event.registered).length
  const upcomingEvents = events.filter((event) => event.status === "upcoming" && event.registered).length
  const completedEvents = events.filter((event) => event.status === "completed" && event.registered).length
  const certificatesEarned = events.filter(
    (event) => event.status === "completed" && event.registered && event.attended,
  ).length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="participant" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
              <p className="text-gray-600 mt-2">Discover amazing events and expand your knowledge</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setQrScannerOpen(true)}>
                <QrCode className="h-4 w-4 mr-2" />
                Quick Check-in
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Registered Events</p>
                  <p className="text-3xl font-bold">{registeredEvents}</p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Upcoming Events</p>
                  <p className="text-3xl font-bold">{upcomingEvents}</p>
                </div>
                <Calendar className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Completed Events</p>
                  <p className="text-3xl font-bold">{completedEvents}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Certificates Earned</p>
                  <p className="text-3xl font-bold">{certificatesEarned}</p>
                </div>
                <Award className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Events</TabsTrigger>
            <TabsTrigger value="registered">My Events</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6 mt-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search events..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={selectedFilter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFilter("all")}
                    >
                      All Events
                    </Button>
                    <Button
                      variant={selectedFilter === "upcoming" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFilter("upcoming")}
                    >
                      Upcoming
                    </Button>
                    <Button
                      variant={selectedFilter === "registered" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFilter("registered")}
                    >
                      Registered
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events List */}
            <div className="grid gap-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-xl font-semibold">{event.title}</h3>
                          <Badge className={getStatusColor(event.status)}>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(event.status)}
                              {event.status}
                            </div>
                          </Badge>
                          {event.registered && <Badge className="bg-blue-100 text-blue-800">Registered</Badge>}
                        </div>
                        <p className="text-gray-600 mb-4">{event.description}</p>
                        <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(event.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {event.registered_count}/{event.capacity} registered
                          </span>
                        </div>
                        <div className="flex gap-2 mb-4">
                          {event.tags.map((tag: string, index: number) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(event.registered_count / event.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-6">
                        {event.status === "upcoming" && !event.registered && (
                          <Button size="sm" onClick={() => handleRegisterEvent(event)}>
                            Register Now
                          </Button>
                        )}
                        {event.registered && event.status === "upcoming" && (
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(event)}>
                            View Details
                          </Button>
                        )}
                        {event.status === "completed" && event.registered && event.attended && (
                          <Button variant="outline" size="sm" onClick={() => handleGetCertificate(event)}>
                            <Award className="h-4 w-4 mr-2" />
                            Get Certificate
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="registered" className="space-y-6 mt-6">
            <div className="grid gap-6">
              {events
                .filter((event) => event.registered)
                .map((event) => (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl font-semibold">{event.title}</h3>
                            <Badge className={getStatusColor(event.status)}>
                              <div className="flex items-center gap-1">
                                {getStatusIcon(event.status)}
                                {event.status}
                              </div>
                            </Badge>
                            {event.attended && <Badge className="bg-green-100 text-green-800">Attended</Badge>}
                          </div>
                          <p className="text-gray-600 mb-4">{event.description}</p>
                          <div className="flex items-center gap-6 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-6">
                          {event.status === "upcoming" && (
                            <Button variant="outline" size="sm" onClick={() => handleViewDetails(event)}>
                              View Details
                            </Button>
                          )}
                          {event.status === "completed" && event.attended && (
                            <Button size="sm" onClick={() => handleGetCertificate(event)}>
                              <Award className="h-4 w-4 mr-2" />
                              Download Certificate
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <QRScannerDialog open={qrScannerOpen} onOpenChange={setQrScannerOpen} />
      
      {/* Registration Form Dialog */}
      {showRegistrationForm && (
        <Dialog open={!!showRegistrationForm} onOpenChange={() => setShowRegistrationForm(null)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Register for {showRegistrationForm.title}</DialogTitle>
              <DialogDescription>
                Please fill out the registration form to secure your spot
              </DialogDescription>
            </DialogHeader>
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                handleSubmitRegistration(showRegistrationForm, registrationData)
              }}
              className="space-y-4"
            >
              {showRegistrationForm.formFields?.map((field: any) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id}>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  
                  {field.type === "text" && (
                    <Input
                      id={field.id}
                      type="text"
                      value={registrationData[field.id] || ""}
                      onChange={(e) => setRegistrationData((prev: any) => ({
                        ...prev,
                        [field.id]: e.target.value
                      }))}
                      required={field.required}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  )}
                  
                  {field.type === "email" && (
                    <Input
                      id={field.id}
                      type="email"
                      value={registrationData[field.id] || ""}
                      onChange={(e) => setRegistrationData((prev: any) => ({
                        ...prev,
                        [field.id]: e.target.value
                      }))}
                      required={field.required}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  )}
                  
                  {field.type === "select" && (
                    <Select
                      value={registrationData[field.id] || ""}
                      onValueChange={(value) => setRegistrationData((prev: any) => ({
                        ...prev,
                        [field.id]: value
                      }))}
                      required={field.required}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option: string) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              ))}
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowRegistrationForm(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Complete Registration
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Event Details Dialog */}
      {showEventDetails && (
        <Dialog open={!!showEventDetails} onOpenChange={() => setShowEventDetails(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{showEventDetails.title}</DialogTitle>
              <DialogDescription>Event Information</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Event Details</h4>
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
                    <span className="text-gray-500">Organizer:</span>
                    <p>{showEventDetails.organizer}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-sm text-gray-600">{showEventDetails.description}</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Capacity</h4>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(showEventDetails.registered_count / showEventDetails.capacity) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {showEventDetails.registered_count} / {showEventDetails.capacity} registered
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
      
      {/* Certificate Dialog */}
      {showCertificate && (
        <Dialog open={!!showCertificate} onOpenChange={() => setShowCertificate(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Certificate of Completion</DialogTitle>
              <DialogDescription>Your certificate for {showCertificate.title}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Award className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Certificate of Completion</h3>
                <p className="text-gray-600 mb-2">This certifies that</p>
                <p className="text-xl font-bold mb-2">Demo Participant</p>
                <p className="text-gray-600 mb-2">has successfully completed</p>
                <p className="text-lg font-semibold mb-4">{showCertificate.title}</p>
                <p className="text-sm text-gray-500">
                  Completed on {new Date(showCertificate.date).toLocaleDateString()}
                </p>
              </div>
              <Button className="w-full">
                Download Certificate
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
