"use client"

import { useState,useEffect} from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ServiceModal } from "@/components/dashboard/service-modal"
import {Service,getService,createService,deleteService}from "@/service/service"
import toast from "react-hot-toast"

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(()=>{
    async function fetchService(){
      const responce = await getService();
      if(responce){
        setServices(responce)
      }
    }
    fetchService()
  },[])



  const handleDelete = async(id: Number) => {
    const response = await deleteService(id);
    toast.success("service deleted successfully")
  }

  const handleSave =async (serviceData:FormData) => {
     const responce = await createService(serviceData);
     if(responce){
      console.log(responce)
      toast.success("Service created succesfully");
     }else{
      toast.error("Service creation failed")
     }
    setIsModalOpen(false)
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
                  alt={service.serviceType}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(Number(service.id))}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardHeader>
              <CardTitle className="text-lg">{service.serviceType}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
        }}
        onSave={handleSave}
      />
    </div>
  )
}
