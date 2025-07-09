"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TestimonialModal } from "@/components/dashboard/testimonial-modal"

interface Testimonial {
  id: string
  logo: string
  title: string
  subtitle: string
  content?: string
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: "1",
      logo: "/placeholder.svg?height=60&width=60",
      title: "Amazing Service",
      subtitle: "John Doe, CEO at TechCorp",
      content: "This company provided exceptional service and exceeded our expectations.",
    },
    {
      id: "2",
      logo: "/placeholder.svg?height=60&width=60",
      title: "Highly Recommended",
      subtitle: "Jane Smith, CTO at StartupXYZ",
      content: "Professional team with great attention to detail.",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setTestimonials(testimonials.filter((testimonial) => testimonial.id !== id))
  }

  const handleSave = (testimonialData: Omit<Testimonial, "id">) => {
    if (editingTestimonial) {
      setTestimonials(
        testimonials.map((testimonial) =>
          testimonial.id === editingTestimonial.id ? { ...testimonialData, id: editingTestimonial.id } : testimonial,
        ),
      )
    } else {
      setTestimonials([...testimonials, { ...testimonialData, id: Date.now().toString() }])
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
        {testimonials.map((testimonial) => (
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
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(testimonial.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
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
