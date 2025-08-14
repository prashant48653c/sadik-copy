"use client";
import Image from "next/image";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BannerModal } from "@/components/dashboard/banner-modal";
import { useState, useEffect } from "react";
import { fetchCarousel, addCarousel, deleteCarousel, reorderBanner, CarouselItem } from "@/service/banner.service";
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
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fetchBanners = async () => {
    try {
      setLoading(true);
     const data = await fetchCarousel();
data.sort((a:any, b:any) => a.order - b.order); // ascending order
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

  // Drag and Drop Functions
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    setIsDragging(true);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setIsDragging(false);
      return;
    }

    // Create new array with reordered items
    const newBanners = [...banners];
    const draggedItem = newBanners[draggedIndex];

    // Remove the dragged item
    newBanners.splice(draggedIndex, 1);
    // Insert it at the new position
    newBanners.splice(dropIndex, 0, draggedItem);

    // Update local state immediately for better UX
    setBanners(newBanners);
    setDraggedIndex(null);
    setIsDragging(false);

    // Send the new order to backend
    try {
      const orderData = newBanners.map((banner, index) => ({
        id: banner.id,
        order: index,
      }));
      console.log("New banner order:", orderData);

      const response = await reorderBanner(orderData);
      if (response) {
        toast.success("Banner order updated successfully");
      } else {
        // Revert changes if API call fails
        await fetchBanners();
        toast.error("Failed to update banner order");
      }
    } catch (error) {
      // Revert changes if API call fails
      await fetchBanners();
      toast.error("Failed to update banner order");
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
            <p className="text-muted-foreground">Manage your website banner images - drag to reorder</p>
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
          <p className="text-muted-foreground">Manage your website banner images - drag to reorder</p>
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
          {banners.map((banner, index) => (
            <Card 
              key={banner.id} 
              className={`overflow-hidden cursor-move transition-all duration-200 ${
                isDragging && draggedIndex === index
                  ? "opacity-50 scale-95 rotate-2"
                  : "hover:shadow-lg"
              }`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
            >
              <div className="relative p-0">
                {/* Drag handle */}
                <div className="absolute top-2 left-2 z-10">
                  <div className="flex items-center justify-center w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 transition-colors">
                    <GripVertical className="h-4 w-4 text-gray-500" />
                  </div>
                </div>

                {/* Action buttons */}
                <div className="absolute top-2 right-2 z-10">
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
                          You want to delete this banner!
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(Number(banner.id))}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>

                <Image
                  src={banner.image}
                  alt={`Banner ${banner.id}`}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/placeholder-image.jpg';
                  }}
                />
              </div>
              
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Banner #{banner.id} (Order: {index + 1})
                  </span>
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