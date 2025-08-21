"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Award, Download, Search, Share, Calendar, Building2, Star } from "lucide-react"
import { Navbar } from "@/components/navbar"

// Mock certificates data
const certificates = [
  {
    id: 1,
    eventTitle: "Advanced React Workshop",
    organizationName: "Computer Science Department",
    completionDate: "2025-01-15",
    certificateId: "CERT-2025-001",
    skills: ["React", "JavaScript", "Frontend Development"],
    rating: 4.8,
    duration: "8 hours",
    instructor: "Dr. Smith"
  },
  {
    id: 2,
    eventTitle: "Web Development Bootcamp",
    organizationName: "Technology Club",
    completionDate: "2025-01-10",
    certificateId: "CERT-2025-002",
    skills: ["HTML", "CSS", "JavaScript", "Node.js"],
    rating: 4.9,
    duration: "16 hours",
    instructor: "Prof. Johnson"
  },
  {
    id: 3,
    eventTitle: "Machine Learning Basics",
    organizationName: "AI/ML Club",
    completionDate: "2024-12-20",
    certificateId: "CERT-2024-098",
    skills: ["Python", "Machine Learning", "Data Science"],
    rating: 4.7,
    duration: "12 hours",
    instructor: "Dr. Wilson"
  },
  {
    id: 4,
    eventTitle: "Cybersecurity Fundamentals",
    organizationName: "Technology Club",
    completionDate: "2024-12-15",
    certificateId: "CERT-2024-089",
    skills: ["Network Security", "Ethical Hacking", "Cybersecurity"],
    rating: 4.6,
    duration: "10 hours",
    instructor: "Security Expert"
  }
]

export default function ParticipantCertificates() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null)

  const filteredCertificates = certificates.filter(cert =>
    cert.eventTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.organizationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleDownloadCertificate = (cert: any) => {
    alert(`Downloading certificate for ${cert.eventTitle}`)
  }

  const handleShareCertificate = (cert: any) => {
    navigator.clipboard.writeText(`Check out my certificate for ${cert.eventTitle}! Certificate ID: ${cert.certificateId}`)
    alert("Certificate link copied to clipboard!")
  }

  const handleViewCertificate = (cert: any) => {
    setSelectedCertificate(cert)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="participant" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
            <p className="text-gray-600 mt-2">Your earned certificates and achievements</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{certificates.length}</div>
            <div className="text-sm text-gray-500">Total Certificates</div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search certificates by event name, organization, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Certificates</p>
                  <p className="text-3xl font-bold">{certificates.length}</p>
                </div>
                <Award className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Average Rating</p>
                  <p className="text-3xl font-bold">4.7</p>
                </div>
                <Star className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Total Hours</p>
                  <p className="text-3xl font-bold">46</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Organizations</p>
                  <p className="text-3xl font-bold">3</p>
                </div>
                <Building2 className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((certificate) => (
            <Card key={certificate.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleViewCertificate(certificate)}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Award className="h-8 w-8 text-yellow-500" />
                  <Badge variant="secondary" className="text-xs">
                    ID: {certificate.certificateId}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{certificate.eventTitle}</CardTitle>
                <CardDescription>{certificate.organizationName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    Completed: {new Date(certificate.completionDate).toLocaleDateString()}
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-4 w-4 mr-2 text-yellow-500" />
                    Rating: {certificate.rating}/5.0
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Skills Learned:</p>
                    <div className="flex flex-wrap gap-1">
                      {certificate.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDownloadCertificate(certificate)
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleShareCertificate(certificate)
                      }}
                    >
                      <Share className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <div className="text-center py-12">
            <Award className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 text-lg">No certificates found</p>
            <p className="text-gray-400">Complete events to earn certificates or try adjusting your search</p>
          </div>
        )}

        {/* Certificate Preview Dialog */}
        {selectedCertificate && (
          <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Certificate Preview</DialogTitle>
                <DialogDescription>
                  Certificate of Completion for {selectedCertificate.eventTitle}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Certificate Design */}
                <div className="border-4 border-blue-200 rounded-lg p-8 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <div className="text-center">
                    <div className="mb-6">
                      <Award className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Certificate of Completion</h2>
                      <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-gray-600 mb-2">This certifies that</p>
                      <p className="text-3xl font-bold text-gray-900 mb-2">Demo Participant</p>
                      <p className="text-gray-600 mb-4">has successfully completed</p>
                      <p className="text-xl font-semibold text-blue-600 mb-4">{selectedCertificate.eventTitle}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                      <div>
                        <p className="text-gray-500">Organization</p>
                        <p className="font-medium">{selectedCertificate.organizationName}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Duration</p>
                        <p className="font-medium">{selectedCertificate.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Completion Date</p>
                        <p className="font-medium">{new Date(selectedCertificate.completionDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Certificate ID</p>
                        <p className="font-medium">{selectedCertificate.certificateId}</p>
                      </div>
                    </div>

                    <div className="flex justify-center gap-4">
                      <div className="text-center">
                        <div className="w-16 h-0.5 bg-gray-400 mb-1"></div>
                        <p className="text-xs text-gray-500">Instructor</p>
                        <p className="text-sm font-medium">{selectedCertificate.instructor}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <Button onClick={() => handleDownloadCertificate(selectedCertificate)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" onClick={() => handleShareCertificate(selectedCertificate)}>
                    <Share className="h-4 w-4 mr-2" />
                    Share Certificate
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
