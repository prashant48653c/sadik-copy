// "use client"
// import Image from "next/image"
// import { Plus, Edit, Trash2 } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { BannerModal } from "@/components/dashboard/banner-modal"
// import { useState,useEffect } from "react"
// import { fetchCarousel } from "@/service/banner.service"
// interface Banner {
//   id: string
//   image: string
  
// }

// export default function BannerPage() {
//   const [banners, setBanners] = useState<Banner[]>([]);
//   useEffect(  ()=>{
//     if (typeof window === "undefined") return;
//     const fetchBanners = async () => {
//       const data = await fetchCarousel();
//       setBanners(data);
//       console.log(data);
//     }
//     fetchBanners();
//   },[])
 

//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [editingBanner, setEditingBanner] = useState<Banner | null>(null)

//   const handleEdit = (banner: Banner) => {
//     setEditingBanner(banner)
//     setIsModalOpen(true)
//   }

//   const handleDelete = (id: string) => {
//     setBanners(banners.filter((banner) => banner.id !== id))
//   }

//   const handleSave = (bannerData: Omit<Banner, "id">) => {
//     if (editingBanner) {
//       setBanners(
//         banners.map((banner) => (banner.id === editingBanner.id ? { ...bannerData, id: editingBanner.id } : banner)),
//       )
//     } else {
//       setBanners([...banners, { ...bannerData, id: Date.now().toString() }])
//     }
//     setIsModalOpen(false)
//     setEditingBanner(null)
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold">Banner Management</h1>
//           <p className="text-muted-foreground">Manage your website banner images</p>
//         </div>
//         <Button onClick={() => setIsModalOpen(true)}>
//           <Plus className="mr-2 h-4 w-4" />
//           Add Banner
//         </Button>
//       </div>

//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {banners.map((banner) => (
//           <Card key={banner.id} className="overflow-hidden">
//             <CardContent className="p-0">
//               <div className="relative">
//                 <Image
//                   src={banner.image || "/placeholder.svg"}
//                   alt={banner.alt}
//                   width={400}
//                   height={200}
//                   className="w-full h-48 object-cover"
//                 />
//                 {banner.isActive && (
//                   <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs">Active</div>
//                 )}
//                 <div className="absolute top-2 right-2 flex space-x-1">
//                   <Button size="sm" variant="secondary" onClick={() => handleEdit(banner)}>
//                     <Edit className="h-3 w-3" />
//                   </Button>
//                   <Button size="sm" variant="destructive" onClick={() => handleDelete(banner.id)}>
//                     <Trash2 className="h-3 w-3" />
//                   </Button>
//                 </div>
//               </div>
//               <div className="p-4">
//                 <h3 className="font-medium">{banner.alt}</h3>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <BannerModal
//         isOpen={isModalOpen}
//         onClose={() => {
//           setIsModalOpen(false)
//           setEditingBanner(null)
//         }}
//         onSave={handleSave}
//         banner={editingBanner}
//       />
//     </div>
//   )
// }

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page