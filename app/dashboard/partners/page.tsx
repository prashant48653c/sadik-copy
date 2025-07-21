"use client"
import { useState,useEffect} from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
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
import { PartnerModal } from "@/components/dashboard/partner-modal"
import {fetchPartners,Partner,deletePartners,createPartner} from "@/service/partner.service"
import { Spinner } from "@/components/ui/spinner"
import toast from "react-hot-toast"


export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading,setLoading]=useState(true)
  async function getPartners(){
      try {
        const response = await fetchPartners();
      if(response){
        setPartners(response)
        setLoading(false)
           }else{
      setLoading(false)
    }
      } catch (error) {
        setLoading(false)
        toast.error("failed to fetch partners")
        console.error("failed to fetch partners:",error)
      }}
  useEffect(()=>{
      getPartners()
  },[])

  const handleDelete = async(id: number) => {
    try {
      const response = await deletePartners(id);
      if(response){
        toast.success("partner deleted successfully");
        getPartners()

      }
    } catch (error) {
      console.error(error);
      toast.error("failed to delete partner")
    }
  }


  const handleSave = async(partnerData:FormData) => {
    try {
      for (const pair of partnerData.entries()) {
  console.log(pair[0], pair[1]);
}

      setIsModalOpen(false);
      setLoading(true);
      const response =await createPartner(partnerData);
      console.log(response);
      if(response){
        await  getPartners();
        setLoading(false)
        toast.success("partner created successfully");
      }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
    } catch (error) {
      console.error(error);
        setLoading(false)

      toast.error("failed to create partner ")
    }

  }

  return  (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Partners Management</h1>
          <p className="text-muted-foreground">Manage your business partners</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Partner
        </Button>
      </div>
       {
        loading?<div><Spinner size="small" className="text-primary" /></div>:<div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
        {partners.map((partner) => (
          <Card key={partner.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={partner.image || "/placeholder.svg"}
                  alt="partner"
                  width={200}
                  height={100}
                  className="w-full h-24 object-contain bg-gray-50 p-4"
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
                   <AlertDialogAction onClick={() => handleDelete(Number(partner.id))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
       }
     

      <PartnerModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
        }}
        onSave={handleSave}
      />
    </div>
  )
}
