"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, Download, Calendar, Briefcase } from "lucide-react"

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

interface CareerViewModalProps {
  isOpen: boolean
  onClose: () => void
  application: Career | null
  onUpdateStatus: (id: string, status: Career["status"]) => void
}

export function CareerViewModal({ isOpen, onClose, application, onUpdateStatus }: CareerViewModalProps) {
  if (!application) return null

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

  const handleStatusChange = (newStatus: Career["status"]) => {
    onUpdateStatus(application.id, newStatus)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{application.name}</h3>
            <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
          </div>

          <div className="grid gap-4">
            <div className="flex items-center space-x-2">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Position:</span>
              <span>{application.position}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Email:</span>
              <a href={`mailto:${application.email}`} className="text-blue-600 hover:underline">
                {application.email}
              </a>
            </div>

            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Phone:</span>
              <a href={`tel:${application.phoneNumber}`} className="text-blue-600 hover:underline">
                {application.phoneNumber}
              </a>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Applied:</span>
              <span>{new Date(application.appliedAt).toLocaleDateString()}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-medium">Resume:</span>
              <Button size="sm" variant="outline">
                <Download className="h-3 w-3 mr-2" />
                {application.resume}
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <span className="font-medium">Update Status:</span>
            <Select value={application.status} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button asChild>
              <a href={`mailto:${application.email}`}>
                <Mail className="h-3 w-3 mr-2" />
                Contact
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
