"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BlogModal } from "@/components/dashboard/blog-modal"

interface Blog {
  id: string
  thumbnailImg: string
  title: string
  createdAt: string
  content: string
  status: "published" | "draft"
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([
    {
      id: "1",
      thumbnailImg: "/placeholder.svg?height=200&width=300",
      title: "Getting Started with React",
      createdAt: "2024-01-15",
      content: "Learn the basics of React development...",
      status: "published",
    },
    {
      id: "2",
      thumbnailImg: "/placeholder.svg?height=200&width=300",
      title: "Advanced TypeScript Tips",
      createdAt: "2024-01-10",
      content: "Explore advanced TypeScript features...",
      status: "draft",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null)

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setBlogs(blogs.filter((blog) => blog.id !== id))
  }

  const handleSave = (blogData: Omit<Blog, "id">) => {
    if (editingBlog) {
      setBlogs(blogs.map((blog) => (blog.id === editingBlog.id ? { ...blogData, id: editingBlog.id } : blog)))
    } else {
      setBlogs([...blogs, { ...blogData, id: Date.now().toString() }])
    }
    setIsModalOpen(false)
    setEditingBlog(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Blog Management</h1>
          <p className="text-muted-foreground">Manage your blog posts</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Blog Post
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <Card key={blog.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={blog.thumbnailImg || "/placeholder.svg"}
                  alt={blog.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2">
                  <Badge variant={blog.status === "published" ? "default" : "secondary"}>{blog.status}</Badge>
                </div>
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(blog)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardHeader>
              <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-1 h-3 w-3" />
                {new Date(blog.createdAt).toLocaleDateString()}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">{blog.content}</p>
            </CardHeader>
          </Card>
        ))}
      </div>

      <BlogModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingBlog(null)
        }}
        onSave={handleSave}
        blog={editingBlog}
      />
    </div>
  )
}
