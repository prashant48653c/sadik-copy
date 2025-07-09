"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ServiceModal } from "@/components/dashboard/service-modal"

interface Service {
  id: string
  title: string
  image: string
  description?: string
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "1",
      title: "Web Development",
      image: "/placeholder.svg?height=200&width=300",
      description: "Custom web development solutions",
    },
    {
      id: "2",
      title: "Mobile Apps",
      image: "/placeholder.svg?height=200&width=300",
      description: "Native and cross-platform mobile applications",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)

  const handleEdit = (service: Service) => {
    setEditingService(service)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setServices(services.filter((service) => service.id !== id))
  }

  const handleSave = (serviceData: Omit<Service, "id">) => {
    if (editingService) {
      setServices(
        services.map((service) =>
          service.id === editingService.id ? { ...serviceData, id: editingService.id } : service,
        ),
      )
    } else {
      setServices([...services, { ...serviceData, id: Date.now().toString() }])
    }
    setIsModalOpen(false)
    setEditingService(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Services Management</h1>
          <p className="text-muted-foreground">Manage your service offerings</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(service)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(service.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardHeader>
              <CardTitle className="text-lg">{service.title}</CardTitle>
              {service.description && <p className="text-sm text-muted-foreground">{service.description}</p>}
            </CardHeader>
          </Card>
        ))}
      </div>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingService(null)
        }}
        onSave={handleSave}
        service={editingService}
      />
    </div>
  )
}
