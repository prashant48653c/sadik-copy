"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import toast from "react-hot-toast"
interface TeamMember {
  id: string
  name: string
  address: string
  role: string
  title: string
  linkedin: string
  link:string
  email: string
  profileImg: string
}

interface TeamModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (member:FormData) => void
  member?: TeamMember | null
}

export function TeamModal({ isOpen, onClose, onSave, member }: TeamModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    role: "",
    title: "",
    linkedin: "",
    email: "",
    link:""
  })
    const [file,setfile]=useState<File|null>()


  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        link: member.link,
        address: member.address,
        role: member.role,
        title: member.title,
        linkedin: member.linkedin,
        email: member.email,
      })
    } else {
      setFormData({
        name: "",
        address: "",
        link: "",
        role: "",
        title: "",
        linkedin: "",
        email: "",
      })
    }
  }, [member])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formdata=new FormData();
    formdata.append("name",formData.name);
    formdata.append("address",formData.address);
    formdata.append("role",formData.role);
    formdata.append("title",formData.title);
    formdata.append("linkedin",formData.linkedin);
    formdata.append("email",formData.email);
    formdata.append("link",formData.link);
    if(file){
      formdata.append("image",file)
    }
    onSave(formdata)
  }
    const handleFileChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
     if(e.target.files){
       setfile(e.target.files[0]);
     }
    }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{member ? "Edit Team Member" : "Add New Team Member"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter title"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder="Enter role"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter address"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Link</Label>
            <Input
              id="link"
              type="link"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              placeholder="Enter portfolio Link"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input
              id="linkedin"
              value={formData.linkedin}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              placeholder="Enter LinkedIn URL"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profileImg">Profile Image URL</Label>
          {!file && member?.profileImg && (
  <div className="mt-2">
    <p className="text-sm text-muted-foreground mb-1">Current Image:</p>
    <img
      src={member.profileImg}
      alt="Current Profile"
      className="h-16 w-16 rounded-md object-cover"
    />
  </div>
)}


            <Input
              id="profileImg"
              type="file"
              onChange={handleFileChange}
              placeholder="Enter profile image URL"
             
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{member ? "Update" : "Create"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
