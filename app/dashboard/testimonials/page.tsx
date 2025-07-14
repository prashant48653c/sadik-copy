"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TestimonialModal } from "@/components/dashboard/testimonial-modal"
import {addTestimonial, getTestimonial,Testimonial,editTestimonial, deleteTestimonial}from "@/service/testimonial.service"
import toast from "react-hot-toast"
import { Spinner } from "@/components/ui/spinner"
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
export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)
  const [loading,setLoading]=useState<Boolean>(true)
    async function fetchTestimonial(){
      try {
        const responce = await getTestimonial();
        if(responce){
          setTestimonials(responce)
          setLoading(false)
        }
      } catch (error) {
        setLoading(false);
        toast.error("no testimonial found")
      }
    }

    useEffect(()=>{
     fetchTestimonial();
    },[])

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial)
    setIsModalOpen(true)
  }

  const handleDelete = async(id: string) => {
    try {
      setLoading(true)
      const responce = await deleteTestimonial(Number(id));
      if(responce){
        toast.success("testimonial deleted successfully")
        await fetchTestimonial()
        setLoading(false)
      }
    } catch (error) {
      toast.error("failed to delete testimonial")
              setLoading(false)

    }
  }

  const handleSave = async(testimonialData:FormData) => {
          setIsModalOpen(false)

    if (editingTestimonial) {
     try {
        setLoading(true);
        const responce =await editTestimonial(testimonialData,Number(editingTestimonial?.id));
        if(responce){
          toast.success("testimonial updated successfully");
          await fetchTestimonial();
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
        toast.error("failed to update testimonial");
        setLoading(false)
      }
    } else {
      try {
        setLoading(true);
        const responce =await addTestimonial(testimonialData);
        if(responce){
          toast.success("testimonial created successfully");
          await fetchTestimonial();
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
        toast.error("failed to create testimonial, you must upload all fields");
        setLoading(false)
      }
    }
    setIsModalOpen(false)
    setEditingTestimonial(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Testimonials Management</h1>
          <p className="text-muted-foreground">Manage customer testimonials</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Testimonial
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading?<div><Spinner></Spinner></div>: testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Image
                    src={testimonial.logo || "/placeholder.svg"}
                    alt="Company logo"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <CardTitle className="text-lg">{testimonial.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{testimonial.subtitle}</p>
                  </div>
                </div>
                <div className="flex space-x-1">
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(testimonial)}>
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
                   <AlertDialogAction onClick={() => handleDelete((testimonial.id))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardHeader>
            {testimonial.content && (
              <CardContent>
                <p className="text-sm text-muted-foreground">{testimonial.content}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <TestimonialModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTestimonial(null)
        }}
        onSave={handleSave}
        testimonial={editingTestimonial}
      />
    </div>
  )
}
