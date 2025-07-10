"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import toast from "react-hot-toast"
interface Service {
  serviceType: string
  image: File
}

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (service:FormData) => void
  service?: Service | null
}

export function ServiceModal({ isOpen, onClose, onSave }: ServiceModalProps) {
   const [serviceType,setServiceType]=useState("")
   const [file,setfile]=useState<File|null>(null)
   const handleFileChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    if(e.target.files){
      setfile(e.target.files[0]);
    }
   }


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!file)return toast.error("please upload image")
      const formdata=new FormData();
     formdata.append("serviceType",serviceType),
     formdata.append("image",file)
    onSave(formdata)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Service</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              onChange={(e) =>setServiceType(e.target.value)}
              placeholder="Enter service title"
              accept="image/*"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              type="file"
              required
              onChange={handleFileChange}
            />
          </div>
         
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Create"</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
