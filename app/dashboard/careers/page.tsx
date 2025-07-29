"use client"

import { useState, useEffect } from "react"
import { Eye, Download, Mail, Phone, Building2, MapPin, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { CareerViewModal } from "@/components/dashboard/career-view-modal"
import { getContact, getEmployers, type Carrier, type Employer } from "@/service/contact.service"

export default function CareersPage() {
  const [applications, setApplications] = useState<Carrier[]>([])
  const [employers, setEmployers] = useState<Employer[]>([])
  const [loadingApplications, setLoadingApplications] = useState(true)
  const [loadingEmployers, setLoadingEmployers] = useState(true)
  const [viewingApplication, setViewingApplication] = useState<Carrier | null>(null)
  const [viewingEmployer, setViewingEmployer] = useState<Employer | null>(null)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isEmployerViewModalOpen, setIsEmployerViewModalOpen] = useState(false)

  useEffect(() => {
    fetchApplications()
    fetchEmployers()
  }, [])

  const fetchApplications = async () => {
    try {
      setLoadingApplications(true)
      const data = await getContact()
      setApplications(data || [])
    } catch (error) {
      console.error("Error fetching applications:", error)
    } finally {
      setLoadingApplications(false)
    }
  }

  const fetchEmployers = async () => {
    try {
      setLoadingEmployers(true)
      const data = await getEmployers()
      setEmployers(data || [])
    } catch (error) {
      console.error("Error fetching employers:", error)
    } finally {
      setLoadingEmployers(false)
    }
  }

  const handleView = (application: Carrier) => {
    setViewingApplication(application)
    setIsViewModalOpen(true)
  }

  const handleViewEmployer = (employer: Employer) => {
    setViewingEmployer(employer)
    setIsEmployerViewModalOpen(true)
  }

  const handleDownloadResume = (resumeUrl: string, applicantName: string) => {
    const link = document.createElement("a")
    link.href = resumeUrl
    link.download = `${applicantName}_resume`
    link.target = "_blank"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getRecentCount = (items: { createdAt: Date }[]) => {
    return items.filter((item) => {
      const itemDate = new Date(item.createdAt)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return itemDate >= weekAgo
    }).length
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case "urgent":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "high":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100"
      case "medium":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "low":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Career Management</h1>
          <p className="text-muted-foreground">Manage job applications and client requests</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={fetchApplications} variant="outline">
            Refresh Applications
          </Button>
          <Button onClick={fetchEmployers} variant="outline">
            Refresh Clients
          </Button>
        </div>
      </div>

      <Tabs defaultValue="applications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="applications">Career Applications</TabsTrigger>
          <TabsTrigger value="clients">Client Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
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
                <CardTitle className="text-sm font-medium">Recent (Last 7 days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{getRecentCount(applications)}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Career Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingApplications ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Loading applications...</p>
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No applications found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Applied Date</TableHead>
                      <TableHead>Resume</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applications.map((application) => (
                      <TableRow key={application.id}>
                        <TableCell className="font-medium">{application.name}</TableCell>
                        <TableCell>
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center text-sm">
                              <Mail className="mr-1 h-3 w-3" />
                              <a href={`mailto:${application.email}`} className="text-blue-600 hover:underline">
                                {application.email}
                              </a>
                            </div>
                            <div className="flex items-center text-sm">
                              <Phone className="mr-1 h-3 w-3" />
                              <a href={`tel:${application.phoneNumber}`} className="text-blue-600 hover:underline">
                                {application.phoneNumber}
                              </a>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{new Date(application.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownloadResume(application.resume, application.name)}
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => handleView(application)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Client Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{employers.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Recent (Last 7 days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{getRecentCount(employers)}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Client Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingEmployers ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Loading client applications...</p>
                </div>
              ) : employers.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No client applications found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Contact Person</TableHead>
                      <TableHead>Job Details</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Urgency</TableHead>
                      <TableHead>Applied Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employers.map((employer) => (
                      <TableRow key={employer.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <div className="flex items-center font-medium">
                              <Building2 className="mr-1 h-3 w-3" />
                              {employer.companyName}
                            </div>
                            {employer.industry && (
                              <div className="text-sm text-muted-foreground">{employer.industry}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center font-medium">
                              <User className="mr-1 h-3 w-3" />
                              {employer.contactPerson}
                            </div>
                            <div className="flex items-center text-sm">
                              <Mail className="mr-1 h-3 w-3" />
                              <a href={`mailto:${employer.email}`} className="text-blue-600 hover:underline">
                                {employer.email}
                              </a>
                            </div>
                            <div className="flex items-center text-sm">
                              <Phone className="mr-1 h-3 w-3" />
                              <a href={`tel:${employer.phoneNumber}`} className="text-blue-600 hover:underline">
                                {employer.phoneNumber}
                              </a>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <div className="font-medium">{employer.jobTitle}</div>
                            {employer.requirements && (
                              <div className="text-sm text-muted-foreground line-clamp-2">{employer.requirements}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <MapPin className="mr-1 h-3 w-3" />
                            {employer.location}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={getUrgencyColor(employer.urgency)}>
                            <Clock className="mr-1 h-3 w-3" />
                            {employer.urgency}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(employer.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => handleViewEmployer(employer)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Mail className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Career Application View Modal */}
      <CareerViewModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false)
          setViewingApplication(null)
        }}
        application={viewingApplication}
      />

      {/* Employer View Modal using shadcn/ui Dialog */}
      <Dialog open={isEmployerViewModalOpen} onOpenChange={setIsEmployerViewModalOpen}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Client Application Details</DialogTitle>
          </DialogHeader>

          {viewingEmployer && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Company Name</Label>
                  <p className="text-lg font-semibold">{viewingEmployer.companyName}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Contact Person</Label>
                  <p className="text-lg">{viewingEmployer.contactPerson}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                  <p className="text-lg">
                    <a href={`mailto:${viewingEmployer.email}`} className="text-blue-600 hover:underline">
                      {viewingEmployer.email}
                    </a>
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Phone Number</Label>
                  <p className="text-lg">
                    <a href={`tel:${viewingEmployer.phoneNumber}`} className="text-blue-600 hover:underline">
                      {viewingEmployer.phoneNumber}
                    </a>
                  </p>
                </div>
              </div>

              {viewingEmployer.industry && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Industry</Label>
                  <p className="text-lg">{viewingEmployer.industry}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Job Title</Label>
                  <p className="text-lg font-semibold">{viewingEmployer.jobTitle}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                  <p className="text-lg">{viewingEmployer.location}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Urgency</Label>
                <div className="mt-1">
                  <Badge variant="secondary" className={getUrgencyColor(viewingEmployer.urgency)}>
                    <Clock className="mr-1 h-3 w-3" />
                    {viewingEmployer.urgency}
                  </Badge>
                </div>
              </div>

              {viewingEmployer.requirements && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Requirements</Label>
                  <p className="text-lg mt-1 whitespace-pre-wrap">{viewingEmployer.requirements}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">Applied Date</Label>
                <p className="text-lg">{new Date(viewingEmployer.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
