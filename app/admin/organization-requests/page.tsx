"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Building2, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  Mail, 
  Phone,
  Calendar,
  FileText,
  User,
  MapPin
} from "lucide-react"
import { Navbar } from "@/components/navbar"

// Mock organization requests data
interface OrganizationRequest {
  id: number
  organizationName: string
  applicantName: string
  applicantEmail: string
  applicantPhone: string
  description: string
  category: string
  expectedMembers: number
  proposedEvents: number
  submissionDate: string
  status: "pending" | "approved" | "rejected"
  documents: string[]
  address: string
  approvedDate?: string
  credentials?: {
    username: string
    password: string
  }
  rejectedDate?: string
  rejectionReason?: string
}

const organizationRequests: OrganizationRequest[] = [
  {
    id: 1,
    organizationName: "Data Science Club",
    applicantName: "Dr. Sarah Wilson",
    applicantEmail: "sarah.wilson@college.edu",
    applicantPhone: "+1 (555) 123-4567",
    description: "A club focused on data science, machine learning, and AI research. We plan to organize workshops, hackathons, and guest lectures from industry experts.",
    category: "Academic Club",
    expectedMembers: 50,
    proposedEvents: 6,
    submissionDate: "2025-08-18",
    status: "pending",
    documents: ["constitution.pdf", "faculty_approval.pdf", "member_list.xlsx"],
    address: "Room 304, Science Building"
  },
  {
    id: 2,
    organizationName: "Photography Society",
    applicantName: "Alex Thompson",
    applicantEmail: "alex.t@college.edu",
    applicantPhone: "+1 (555) 234-5678",
    description: "A community for photography enthusiasts to share knowledge, organize photo walks, exhibitions, and workshops on various photography techniques.",
    category: "Arts & Culture",
    expectedMembers: 30,
    proposedEvents: 4,
    submissionDate: "2025-08-17",
    status: "pending",
    documents: ["application_form.pdf", "sample_portfolio.pdf"],
    address: "Arts Building, Room 201"
  },
  {
    id: 3,
    organizationName: "Environmental Action Group",
    applicantName: "Maria Rodriguez",
    applicantEmail: "maria.r@college.edu",
    applicantPhone: "+1 (555) 345-6789",
    description: "Dedicated to promoting environmental awareness and sustainability on campus through clean-up drives, tree plantation, and awareness campaigns.",
    category: "Social Service",
    expectedMembers: 75,
    proposedEvents: 8,
    submissionDate: "2025-08-15",
    status: "pending",
    documents: ["proposal.pdf", "environmental_plan.pdf", "budget_estimate.xlsx"],
    address: "Main Campus, Green Building"
  },
  {
    id: 4,
    organizationName: "Entrepreneurship Cell",
    applicantName: "John Smith",
    applicantEmail: "john.smith@college.edu",
    applicantPhone: "+1 (555) 456-7890",
    description: "Foster entrepreneurial spirit among students through startup competitions, mentorship programs, and networking events with successful entrepreneurs.",
    category: "Professional Development",
    expectedMembers: 40,
    proposedEvents: 5,
    submissionDate: "2025-08-12",
    status: "approved",
    documents: ["business_plan.pdf", "mentor_agreements.pdf"],
    address: "Business Building, Room 105",
    approvedDate: "2025-08-20",
    credentials: {
      username: "entrepreneur_org",
      password: "entre2025"
    }
  },
  {
    id: 5,
    organizationName: "Gaming League",
    applicantName: "Chris Lee",
    applicantEmail: "chris.lee@college.edu",
    applicantPhone: "+1 (555) 567-8901",
    description: "Organize esports tournaments, gaming workshops, and create a community for gaming enthusiasts across different game genres.",
    category: "Recreation",
    expectedMembers: 60,
    proposedEvents: 10,
    submissionDate: "2025-08-10",
    status: "rejected",
    documents: ["gaming_proposal.pdf"],
    address: "Student Center, Room 301",
    rejectedDate: "2025-08-19",
    rejectionReason: "Insufficient faculty support and overlapping with existing gaming club activities."
  }
]

export default function OrganizationRequests() {
  const [requests, setRequests] = useState<OrganizationRequest[]>(organizationRequests)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRequest, setSelectedRequest] = useState<OrganizationRequest | null>(null)
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.organizationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleApprove = (requestId: number) => {
    const request = requests.find(r => r.id === requestId)
    if (!request) return

    const credentials = {
      username: request.organizationName.toLowerCase().replace(/\s+/g, "_") + "_org",
      password: request.organizationName.toLowerCase().replace(/\s+/g, "") + "2025"
    }

    setRequests(requests.map(r => 
      r.id === requestId 
        ? { ...r, status: "approved", approvedDate: new Date().toISOString().split("T")[0], credentials }
        : r
    ))
    alert(`✅ Organization "${request.organizationName}" has been approved!\n\nCredentials generated:\nUsername: ${credentials.username}\nPassword: ${credentials.password}\n\nThe organization can now log in and start creating events.`)
  }

  const handleReject = (requestId: number) => {
    const request = requests.find(r => r.id === requestId)
    if (!request) return

    const reason = prompt("Please provide a clear reason for rejecting this organization request:")
    if (!reason) return

    setRequests(requests.map(r => 
      r.id === requestId 
        ? { ...r, status: "rejected", rejectedDate: new Date().toISOString().split("T")[0], rejectionReason: reason }
        : r
    ))
    alert(`❌ Organization request for "${request.organizationName}" has been rejected.\n\nReason: ${reason}\n\nThe applicant will be notified via email.`)
  }

  const handleViewDetails = (request: OrganizationRequest) => {
    setSelectedRequest(request)
  }

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === "pending").length,
    approved: requests.filter(r => r.status === "approved").length,
    rejected: requests.filter(r => r.status === "rejected").length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Organization Requests</h1>
            <p className="text-gray-600 mt-2">Review and approve organization registration requests</p>
          </div>
          <Button variant="outline" onClick={() => window.location.href = '/admin'}>
            ← Back to Dashboard
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Requests</p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Pending Review</p>
                  <p className="text-3xl font-bold">{stats.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Approved</p>
                  <p className="text-3xl font-bold">{stats.approved}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Rejected</p>
                  <p className="text-3xl font-bold">{stats.rejected}</p>
                </div>
                <XCircle className="h-8 w-8 text-red-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by organization name, applicant, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={statusFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("all")}
            >
              All
            </Button>
            <Button
              variant={statusFilter === "pending" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("pending")}
            >
              Pending
            </Button>
            <Button
              variant={statusFilter === "approved" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("approved")}
            >
              Approved
            </Button>
            <Button
              variant={statusFilter === "rejected" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("rejected")}
            >
              Rejected
            </Button>
          </div>
        </div>

        {/* Requests Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Applicant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900">{request.organizationName}</div>
                      <div className="text-gray-500 text-sm">
                        {request.expectedMembers} expected members
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{request.applicantName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-gray-900">{request.applicantName}</div>
                        <div className="text-gray-500 text-sm">{request.applicantEmail}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{request.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      {new Date(request.submissionDate).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(request.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(request)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {request.status === "pending" && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleApprove(request.id)}
                            className="text-green-600 hover:text-green-800"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReject(request.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {filteredRequests.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 text-lg">No organization requests found</p>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Request Details Dialog */}
        {selectedRequest && (
          <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  {selectedRequest.organizationName}
                </DialogTitle>
                <DialogDescription>
                  Organization registration request details
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Organization Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Building2 className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Name:</span>
                        <span className="ml-2">{selectedRequest.organizationName}</span>
                      </div>
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Category:</span>
                        <span className="ml-2">{selectedRequest.category}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Expected Members:</span>
                        <span className="ml-2">{selectedRequest.expectedMembers}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Proposed Events:</span>
                        <span className="ml-2">{selectedRequest.proposedEvents} per year</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Address:</span>
                        <span className="ml-2">{selectedRequest.address}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Applicant Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Name:</span>
                        <span className="ml-2">{selectedRequest.applicantName}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Email:</span>
                        <span className="ml-2">{selectedRequest.applicantEmail}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Phone:</span>
                        <span className="ml-2">{selectedRequest.applicantPhone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description and Documents */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {selectedRequest.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Submitted Documents</h3>
                    <div className="space-y-2">
                      {selectedRequest.documents.map((doc: string, index: number) => (
                        <div key={index} className="flex items-center text-sm">
                          <FileText className="h-4 w-4 mr-2 text-gray-400" />
                          <span className="text-blue-600 hover:underline cursor-pointer">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Status Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <span className="font-medium">Current Status:</span>
                        <span className="ml-2">{getStatusBadge(selectedRequest.status)}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="font-medium">Submitted:</span>
                        <span className="ml-2">{new Date(selectedRequest.submissionDate).toLocaleDateString()}</span>
                      </div>
                      
                      {selectedRequest.status === "approved" && selectedRequest.credentials && (
                        <div className="mt-4 p-3 bg-green-50 rounded-lg">
                          <h4 className="font-medium text-green-800 mb-2">Organization Credentials</h4>
                          <div className="text-sm text-green-700">
                            <div>Username: <code className="bg-green-100 px-1 rounded">{selectedRequest.credentials.username}</code></div>
                            <div>Password: <code className="bg-green-100 px-1 rounded">{selectedRequest.credentials.password}</code></div>
                          </div>
                        </div>
                      )}

                      {selectedRequest.status === "rejected" && selectedRequest.rejectionReason && (
                        <div className="mt-4 p-3 bg-red-50 rounded-lg">
                          <h4 className="font-medium text-red-800 mb-2">Rejection Reason</h4>
                          <p className="text-sm text-red-700">{selectedRequest.rejectionReason}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {selectedRequest.status === "pending" && (
                <div className="flex justify-center space-x-4 pt-6 border-t">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      handleReject(selectedRequest.id)
                      setSelectedRequest(null)
                    }}
                    className="text-red-600 border-red-200 hover:bg-red-50 px-8"
                  >
                    <XCircle className="h-5 w-5 mr-2" />
                    Reject Application
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => {
                      handleApprove(selectedRequest.id)
                      setSelectedRequest(null)
                    }}
                    className="bg-green-600 hover:bg-green-700 px-8"
                  >
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Approve & Create Organization
                  </Button>
                </div>
              )}

              {selectedRequest.status !== "pending" && (
                <div className="flex justify-center pt-6 border-t">
                  <p className="text-gray-500 text-sm">
                    This application has been {selectedRequest.status === "approved" ? "approved" : "rejected"}.
                    {selectedRequest.status === "approved" && " Organization credentials have been generated."}
                  </p>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
