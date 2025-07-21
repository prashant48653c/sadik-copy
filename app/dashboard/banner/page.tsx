"use client";
import Image from "next/image";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BannerModal } from "@/components/dashboard/banner-modal";
import { useState, useEffect } from "react";
import { fetchCarousel, addCarousel, deleteCarousel, CarouselItem } from "@/service/banner.service";
import toast from "react-hot-toast";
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
export default function BannerPage() {
  const [banners, setBanners] = useState<CarouselItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<CarouselItem | null>(null);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const data = await fetchCarousel();
      setBanners(data);
      console.log("Fetched banners:", data);
    } catch (error) {
      toast.error("Failed to fetch banners");
      console.error("Error fetching banners:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleSave = async (bannerData: FormData) => {
    setIsModalOpen(false);
    setLoading(true);
    
    try {
      const success = await addCarousel(bannerData);
      if (success) {
        await fetchBanners();
        toast.success("Banner created successfully");
      } else {
        toast.error("Failed to create banner");
      }
    } catch (error) {
      toast.error("Failed to create banner");
      console.error("Error creating banner:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const success = await deleteCarousel(id);
      if (success) {
        await fetchBanners();
        toast.success("Banner deleted successfully");
      } else {
        toast.error("Failed to delete banner");
      }
    } catch (error) {
      toast.error("Failed to delete banner");
      console.error("Error deleting banner:", error);
    }
  };



  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingBanner(null);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Banner Management</h1>
            <p className="text-muted-foreground">Manage your website banner images</p>
          </div>
          <Button disabled>
            <Plus className="mr-2 h-4 w-4" />
            Add Banner
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="w-full h-48 bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <div className="h-4 bg-gray-200 animate-pulse w-16"></div>
                    <div className="flex space-x-2">
                      <div className="h-8 w-8 bg-gray-200 animate-pulse rounded"></div>
                      <div className="h-8 w-8 bg-gray-200 animate-pulse rounded"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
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
          Add Banner
        </Button>
      </div>

      {banners.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No banners found</p>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Banner
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {banners.map((banner) => (
            <Card key={banner.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={banner.image}
                    alt={`Banner ${banner.id}`}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/placeholder-image.jpg'; // Fallback image
                    }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      Banner #{banner.id}
                    </span>
                    <div className="flex space-x-2">
                 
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
                   <AlertDialogAction onClick={() => handleDelete((Number(banner.id)))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <BannerModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleSave}
        banner={editingBanner}
      />
    </div>
  );
}