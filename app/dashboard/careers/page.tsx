"use client"

import { useState } from "react"
import { Eye, Download, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CareerViewModal } from "@/components/dashboard/career-view-modal"

interface Career {
  id: string
  name: string
  email: string
  phoneNumber: string
  resume: string
  appliedAt: string
  position: string
  status: "new" | "reviewed" | "shortlisted" | "rejected"
}

export default function CareersPage() {
  const [applications, setApplications] = useState<Career[]>([
    {
      id: "1",
      name: "Alice Johnson",
      email: "alice@example.com",
      phoneNumber: "+1-555-0123",
      resume: "alice_johnson_resume.pdf",
      appliedAt: "2024-01-15",
      position: "Frontend Developer",
      status: "new",
    },
    {
      id: "2",
      name: "Bob Wilson",
      email: "bob@example.com",
      phoneNumber: "+1-555-0456",
      resume: "bob_wilson_resume.pdf",
      appliedAt: "2024-01-14",
      position: "Backend Developer",
      status: "reviewed",
    },
  ])

  const [viewingApplication, setViewingApplication] = useState<Career | null>(null)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)

  const handleView = (application: Career) => {
    setViewingApplication(application)
    setIsViewModalOpen(true)
  }

  const updateStatus = (id: string, status: Career["status"]) => {
    setApplications(applications.map((app) => (app.id === id ? { ...app, status } : app)))
  }

  const getStatusColor = (status: Career["status"]) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "reviewed":
        return "bg-yellow-100 text-yellow-800"
      case "shortlisted":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Career Applications</h1>
          <p className="text-muted-foreground">View and manage job applications</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">New</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {applications.filter((app) => app.status === "new").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Reviewed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {applications.filter((app) => app.status === "reviewed").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {applications.filter((app) => app.status === "shortlisted").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Applied Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((application) => (
                <TableRow key={application.id}>
                  <TableCell className="font-medium">{application.name}</TableCell>
                  <TableCell>{application.position}</TableCell>
                  <TableCell>
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="mr-1 h-3 w-3" />
                        {application.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="mr-1 h-3 w-3" />
                        {application.phoneNumber}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{new Date(application.appliedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => handleView(application)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CareerViewModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false)
          setViewingApplication(null)
        }}
        application={viewingApplication}
        onUpdateStatus={updateStatus}
      />
    </div>
  )
}
