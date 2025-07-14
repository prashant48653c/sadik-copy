"use client"
import Image from "next/image"
import { Plus, Edit, Trash2, Divide } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BannerModal } from "@/components/dashboard/banner-modal"
import { useState,useEffect } from "react"
import { fetchCarousel,addCarousel,deleteCarousel} from "@/service/banner.service"
import toast from "react-hot-toast"

export default function BannerPage() {
  const [banner, setBanner] = useState("");
  const [loading,setLoading]=useState(true)
    const fetchBanners = async () => {
      const data = await fetchCarousel();
      setBanner(data);
      console.log(data);
    }
  useEffect(  ()=>{
  
    fetchBanners();
  },[])
 

  const [isModalOpen, setIsModalOpen] = useState(false)





  const handleSave =async (bannerData:FormData) => {
    setIsModalOpen(false)
    setLoading(true)
    try {
      const responce = await addCarousel(bannerData);
      if(responce){
        await fetchCarousel();
        toast.success("banner created successfully");
      }else{
        toast.error("failed to create banner ")
        setLoading(false)
      }
    } catch (error) {
              toast.error("failed to create banner ")

      setLoading(false)
    }

  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Banner Management</h1>
          <p className="text-muted-foreground">Manage your website banner images</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Replace Banner
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
       
          <Card  className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                {
                banner? <Image
                  src={banner}
                  alt={"banner"}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />: <div className="w-full h-48"></div>
                }
               
              
               
              </div>
           
            </CardContent>
          </Card>
      </div>

      <BannerModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
        }}
        onSave={handleSave}
      />
    </div>
  )
}

