"use client"

import { useState,useEffect} from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ServiceModal } from "@/components/dashboard/service-modal"
import {Service,getService,createService,deleteService}from "@/service/service"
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
export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading,setLoading]=useState(true)
   async function fetchService(){
     try {
       const responce = await getService();
      if(responce){
        setServices(responce);
        setLoading(false)
      }
     } catch (error) {
              setLoading(false)
              toast("no services available")

     }
    }


  useEffect(()=>{
   
    fetchService()
  },[])



  const handleDelete = async(id: Number) => {
    try {
      setLoading(true);
      const response = await deleteService(id);
      if(response){
        await fetchService()

        setLoading(false)
        toast.success("service deleted successfully")
      }
    } catch (error) {
      toast.error("failed to delete service")
      setLoading(false)
    }
  }

  const handleSave =async (serviceData:FormData) => {
        setIsModalOpen(false)
        setLoading(true)
        try {
     const responce = await createService(serviceData);
     if(responce){
      setLoading(false)
     await fetchService()
      console.log(responce)
      toast.success("Service created succesfully");
     }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
        } catch (error) {
        setLoading(false)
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
        {loading?<div><Spinner></Spinner></div>: services.map((service) => (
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
                   <AlertDialogAction onClick={() => handleDelete(Number(service.id))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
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
