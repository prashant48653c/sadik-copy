"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BlogModal } from "@/components/dashboard/blog-modal"
import {addBlog, Blog, deleteBlog, editBlog, getBlog} from "@/service/blog.service"
import toast from "react-hot-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Spinner } from "@/components/ui/spinner"
export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null)
  const [loading,setLoading]=useState(true)

  async function fetchBlogs(){
    try {
      const responce = await getBlog();
      if(responce){
        setLoading(false);
        setBlogs(responce)
      }
    } catch (error) {
      setLoading(false)
      toast.error("no blogs founds")
    }
  }
  useEffect(()=>{
   fetchBlogs()
  },[])
  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog)
    setIsModalOpen(true)
  }

  const handleDelete = async(id: number) => {
    try {
      setLoading(true);
      const responce = await deleteBlog(id);
      if(responce){
        await fetchBlogs()
        toast.success("blog deleted successfully")
        setLoading(false)
      }
    } catch (error) {
      setLoading(false);
      toast.error("failed to delete blog")
    }
  }

  const handleSave = async(blogData:FormData) => {
    setIsModalOpen(false)
    setLoading(true);
    if (editingBlog) {
      try {
        const responce =await  editBlog(blogData,Number(editingBlog.id))
        if(responce){
          await fetchBlogs()
         setLoading(false);
         toast.success("blog updated successfully");
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
        toast.error("failed to update blogs");
        setLoading(false)
      }
    } else {
          try {
        const responce =await  addBlog(blogData)
        if(responce){
          await fetchBlogs()
         setLoading(false);
         toast.success("blog created successfully");
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
        toast.error("failed to update blogs, you must upload all fields");
        setLoading(false)
      }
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
        {loading?<div><Spinner></Spinner></div>:blogs.map((blog) => (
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
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(blog)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                    <AlertDialog>
                    <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                   <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                 <AlertDialogDescription>
                    You want to delete this partner!
                   </AlertDialogDescription>
                     </AlertDialogHeader>
                     <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                   <AlertDialogAction onClick={() => handleDelete((Number(blog.id)))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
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
