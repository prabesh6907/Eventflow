"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  HelpCircle, 
  Search, 
  Send, 
  Book, 
  Video, 
  MessageCircle, 
  Mail, 
  Phone, 
  Users, 
  Calendar, 
  QrCode, 
  Award,
  Settings,
  ChevronRight,
  ExternalLink,
  Download
} from "lucide-react"
import { Navbar } from "@/components/navbar"

const faqs = [
  {
    id: 1,
    question: "How do I create my first event?",
    answer: "To create an event, go to your organizer dashboard and click the 'Create Event' button. Fill in the event details including title, date, time, location, and description. You can also add custom registration fields and set the event capacity.",
    category: "organizer"
  },
  {
    id: 2,
    question: "How do participants register for events?",
    answer: "Participants can browse events on their dashboard, view event details, and click 'Register' to sign up. They'll need to fill out any required registration fields and will receive a confirmation email.",
    category: "participant"
  },
  {
    id: 3,
    question: "How does QR code check-in work?",
    answer: "Each event generates a unique QR code. Participants can scan this code using their phone camera or the built-in QR scanner to check in. Organizers can also scan participant QR codes for attendance tracking.",
    category: "general"
  },
  {
    id: 4,
    question: "When are certificates issued?",
    answer: "Certificates are automatically generated after an event is marked as completed and participants have been checked in. Participants can download their certificates from their dashboard or the 'My Certificates' page.",
    category: "participant"
  },
  {
    id: 5,
    question: "How do I manage user permissions?",
    answer: "Admins can manage user roles and permissions from the Users page. You can assign organizer or participant roles, activate or deactivate accounts, and manage organization access.",
    category: "admin"
  },
  {
    id: 6,
    question: "Can I export event data?",
    answer: "Yes, organizers can export attendance data, registration lists, and analytics reports from the event details page or analytics dashboard. Data can be exported in CSV or PDF format.",
    category: "organizer"
  },
  {
    id: 7,
    question: "How do I reset my password?",
    answer: "Click 'Forgot Password' on the login page and enter your email address. You'll receive a password reset link. You can also change your password from the Settings page when logged in.",
    category: "general"
  },
  {
    id: 8,
    question: "What browsers are supported?",
    answer: "EventFlow works on all modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version of your preferred browser for the best experience.",
    category: "general"
  }
]

const guides = [
  {
    id: 1,
    title: "Getting Started Guide",
    description: "Everything you need to know to start using EventFlow",
    category: "general",
    icon: Book,
    duration: "5 min read"
  },
  {
    id: 2,
    title: "Creating Your First Event",
    description: "Step-by-step guide for organizers",
    category: "organizer",
    icon: Calendar,
    duration: "3 min read"
  },
  {
    id: 3,
    title: "Managing Registrations",
    description: "Handle participant registrations effectively",
    category: "organizer",
    icon: Users,
    duration: "4 min read"
  },
  {
    id: 4,
    title: "QR Code Setup",
    description: "Set up contactless check-in for your events",
    category: "organizer",
    icon: QrCode,
    duration: "2 min read"
  },
  {
    id: 5,
    title: "Participant Guide",
    description: "How to find, register, and attend events",
    category: "participant",
    icon: Users,
    duration: "3 min read"
  },
  {
    id: 6,
    title: "Certificate Management",
    description: "Download and manage your certificates",
    category: "participant",
    icon: Award,
    duration: "2 min read"
  }
]

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [supportForm, setSupportForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "medium"
  })

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const filteredGuides = guides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || guide.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Support ticket submitted! We'll get back to you within 24 hours.")
    setSupportForm({
      name: "",
      email: "",
      subject: "",
      message: "",
      priority: "medium"
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="participant" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get help with EventFlow. Find answers, guides, and contact support.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search for help articles, guides, or FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("all")}
                  size="sm"
                >
                  All
                </Button>
                <Button 
                  variant={selectedCategory === "general" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("general")}
                  size="sm"
                >
                  General
                </Button>
                <Button 
                  variant={selectedCategory === "organizer" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("organizer")}
                  size="sm"
                >
                  Organizer
                </Button>
                <Button 
                  variant={selectedCategory === "participant" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("participant")}
                  size="sm"
                >
                  Participant
                </Button>
                <Button 
                  variant={selectedCategory === "admin" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("admin")}
                  size="sm"
                >
                  Admin
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="faq" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="faq" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              FAQs
            </TabsTrigger>
            <TabsTrigger value="guides" className="flex items-center gap-2">
              <Book className="h-4 w-4" />
              Guides
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Contact Support
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Resources
            </TabsTrigger>
          </TabsList>

          {/* FAQ Section */}
          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>
                  Find quick answers to common questions about EventFlow
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredFAQs.length === 0 ? (
                  <div className="text-center py-12">
                    <HelpCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No FAQs found</h3>
                    <p className="text-gray-600">Try adjusting your search terms or contact support</p>
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="space-y-2">
                    {filteredFAQs.map((faq) => (
                      <AccordionItem key={faq.id} value={`faq-${faq.id}`} className="border rounded-lg px-4">
                        <AccordionTrigger className="text-left">
                          <div className="flex items-center gap-3">
                            <span>{faq.question}</span>
                            <Badge variant="outline" className="ml-auto">
                              {faq.category}
                            </Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Guides Section */}
          <TabsContent value="guides">
            <Card>
              <CardHeader>
                <CardTitle>Help Guides</CardTitle>
                <CardDescription>
                  Step-by-step guides to help you make the most of EventFlow
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredGuides.length === 0 ? (
                  <div className="text-center py-12">
                    <Book className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No guides found</h3>
                    <p className="text-gray-600">Try adjusting your search terms</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredGuides.map((guide) => (
                      <Card key={guide.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <guide.icon className="h-6 w-6 text-blue-600" />
                            </div>
                            <Badge variant="outline">{guide.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-2">{guide.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">{guide.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">{guide.duration}</span>
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Support Section */}
          <TabsContent value="contact">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>
                    Can't find what you're looking for? Send us a message and we'll help you out.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSupportSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={supportForm.name}
                          onChange={(e) => setSupportForm({...supportForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={supportForm.email}
                          onChange={(e) => setSupportForm({...supportForm, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={supportForm.subject}
                        onChange={(e) => setSupportForm({...supportForm, subject: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        value={supportForm.message}
                        onChange={(e) => setSupportForm({...supportForm, message: e.target.value})}
                        rows={5}
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Other Ways to Reach Us</CardTitle>
                  <CardDescription>
                    Multiple ways to get in touch with our support team
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Email Support</h4>
                      <p className="text-sm text-gray-600">support@eventflow.com</p>
                      <p className="text-xs text-gray-500">Response within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Live Chat</h4>
                      <p className="text-sm text-gray-600">Available 9 AM - 5 PM PST</p>
                      <Button variant="link" className="p-0 h-auto text-xs">
                        Start Chat <ExternalLink className="h-3 w-3 ml-1" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Phone className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Phone Support</h4>
                      <p className="text-sm text-gray-600">+1 (555) 123-HELP</p>
                      <p className="text-xs text-gray-500">Mon-Fri, 9 AM - 5 PM PST</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Emergency Support</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      For critical issues during events, use our emergency hotline:
                    </p>
                    <p className="font-mono text-lg text-blue-800">+1 (555) 911-EVENT</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources Section */}
          <TabsContent value="resources">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Video Tutorials
                  </CardTitle>
                  <CardDescription>
                    Watch step-by-step video guides
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Getting Started</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Event Creation</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">QR Code Setup</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Downloads
                  </CardTitle>
                  <CardDescription>
                    Useful templates and resources
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Event Planning Template</span>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Registration Form Guide</span>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Best Practices PDF</span>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Community
                  </CardTitle>
                  <CardDescription>
                    Connect with other users
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">User Forum</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Feature Requests</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Success Stories</span>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
