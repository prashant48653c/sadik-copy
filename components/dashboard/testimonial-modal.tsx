"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Testimonial {
  id: string
  logo: string
  title: string
  subtitle: string
  content?: string
}

interface TestimonialModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (testimonial:FormData) => void
  testimonial?: Testimonial | null
}

export function TestimonialModal({ isOpen, onClose, onSave, testimonial }: TestimonialModalProps) {
  const [formData, setFormData] = useState({
    logo: "",
    title: "",
    subtitle: "",
    content: "",
  })
    const [file,setfile]=useState<File|null>()

  useEffect(() => {
    if (testimonial) {
      setFormData({
        logo: testimonial.logo,
        title: testimonial.title,
        subtitle: testimonial.subtitle,
        content: testimonial.content || "",
      })
    } else {
      setFormData({
        logo: "",
        title: "",
        subtitle: "",
        content: "",
      })
    }
  }, [testimonial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formdata=new FormData();
    formdata.append("title",formData?.title)
    formdata.append("subtitle",formData?.subtitle)
    formdata.append("content",formData?.content)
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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{testimonial ? "Edit Testimonial" : "Add New Testimonial"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter testimonial title"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Input
              id="subtitle"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              placeholder="Enter subtitle (e.g., Name, Position at Company)"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo">Logo URL</Label>
             {!file && testimonial?.logo && (
              <div className="mt-2">
                <p className="text-sm text-muted-foreground mb-1">Current Image:</p>
                <img
                  src={testimonial.logo}
                  alt="Current Profile"
                  className="h-16 w-16 rounded-md object-cover"
                />
              </div>
            )}
                        <Input
                          id="profileImg"
                          type="file"
                          onChange={handleFileChange}
                          placeholder=" image URL"
                         
                        />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Enter testimonial content"
              rows={4}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{testimonial ? "Update" : "Create"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
