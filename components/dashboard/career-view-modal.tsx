"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, Download, Calendar, User } from "lucide-react"

interface Career {
  id: number
  name: string
  email: string
  phoneNumber: string
  resume: string
  createdAt: Date
}

interface CareerViewModalProps {
  isOpen: boolean
  onClose: () => void
  application: Career | null
}

export function CareerViewModal({ isOpen, onClose, application }: CareerViewModalProps) {
  if (!application) return null

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = application.resume
    link.download = `${application.name}_resume`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-muted-foreground" />
            <h3 className="text-lg font-semibold">{application.name}</h3>
          </div>

          <div className="grid gap-4">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Email:</span>
              <a 
                href={`mailto:${application.email}`} 
                className="text-blue-600 hover:underline"
              >
                {application.email}
              </a>
            </div>

            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Phone:</span>
              <a 
                href={`tel:${application.phoneNumber}`} 
                className="text-blue-600 hover:underline"
              >
                {application.phoneNumber}
              </a>
            </div>

            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Applied:</span>
              <span>{formatDate(application.createdAt)}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-medium">Resume:</span>
              <Button size="sm" variant="outline" onClick={handleDownloadResume}>
                <Download className="h-3 w-3 mr-2" />
                Download Resume
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              Click the button above to download the applicant's resume
            </div>
          </div>

          <Separator />

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}