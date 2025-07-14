"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Blog {
  id: string
  thumbnailImg: string
  title: string
  createdAt: string
  content: string
}

interface BlogModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (blog:FormData) => void
  blog?: Blog | null
}

export function BlogModal({ isOpen, onClose, onSave, blog }: BlogModalProps) {
 const [file,setfile]=useState<File|null>()
  
  const [formData, setFormData] = useState({
    thumbnailImg: "",
    title: "",
    createdAt: "",
    content: "",
  })

  useEffect(() => {
    if (blog) {
      setFormData({
        thumbnailImg: blog.thumbnailImg,
        title: blog.title,
        createdAt: blog.createdAt,
        content: blog.content,
      })
    } else {
      setFormData({
        thumbnailImg: "",
        title: "",
        createdAt: new Date().toISOString().split("T")[0],
        content: "",
      })
    }
  }, [blog])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formdata= new FormData()
     formdata.append("title",formData.title)
     formdata.append("content",formData.content)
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
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{blog ? "Edit Blog Post" : "Add New Blog Post"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter blog title"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="thumbnailImg">Thumbnail Image URL</Label>
                {!file && blog?.thumbnailImg && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground mb-1">Current Image:</p>
                            <img
                              src={blog.thumbnailImg}
                              alt="Current Profile"
                              className="h-16 w-16 rounded-md object-cover"
                            />
                          </div>
                        )}
                                  <Input
                                      id="blogImage"
                                      type="file"
                                      onChange={handleFileChange}
                                      placeholder=" image URL"
                                     
                                    />
          </div>
          <div className="grid grid-cols-2 gap-4">
        
    
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Enter blog content"
              rows={8}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{blog ? "Update" : "Create"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
