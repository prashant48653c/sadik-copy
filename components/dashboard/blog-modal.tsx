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
  status: "published" | "draft"
}

interface BlogModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (blog: Omit<Blog, "id">) => void
  blog?: Blog | null
}

export function BlogModal({ isOpen, onClose, onSave, blog }: BlogModalProps) {
  const [formData, setFormData] = useState({
    thumbnailImg: "",
    title: "",
    createdAt: "",
    content: "",
    status: "draft" as "published" | "draft",
  })

  useEffect(() => {
    if (blog) {
      setFormData({
        thumbnailImg: blog.thumbnailImg,
        title: blog.title,
        createdAt: blog.createdAt,
        content: blog.content,
        status: blog.status,
      })
    } else {
      setFormData({
        thumbnailImg: "",
        title: "",
        createdAt: new Date().toISOString().split("T")[0],
        content: "",
        status: "draft",
      })
    }
  }, [blog])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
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
            <Input
              id="thumbnailImg"
              value={formData.thumbnailImg}
              onChange={(e) => setFormData({ ...formData, thumbnailImg: e.target.value })}
              placeholder="Enter thumbnail image URL"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="createdAt">Created Date</Label>
              <Input
                id="createdAt"
                type="date"
                value={formData.createdAt}
                onChange={(e) => setFormData({ ...formData, createdAt: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "published" | "draft") => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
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
