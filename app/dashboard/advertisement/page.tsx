"use client";

import api from "@/lib/axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getService, Service } from "@/service/service";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Advertisement = () => {
  const [advertisements, setAdvertisements] = useState([]);
  const [selectedAd, setSelectedAd] = useState({ title: "", image: "", id: 0 });
  const [newAd, setNewAd] = useState({ 
    title: "", 
    image: null as File | null, 
    serviceId: "" 
  });
  const [services, setServices] = useState<Service[] | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  async function fetchService() {
    try {
      const response: Service[] = await getService();
      if (response) {
        setServices(response);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  }

  const fetchAdvertisements = async () => {
    try {
      const response = await api.get("/landing/advertisement");
      console.log(response);
      setAdvertisements(response.data.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching advertisements:", error);
      return [];
    }
  };

  const postAd = async (title: string, image: File, serviceId: string) => {
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('image', image);
      formData.append('serviceId', serviceId);

      await api.post("/landing/advertisement", formData
      );

      fetchAdvertisements();
      setNewAd({ title: "", image: null, serviceId: "" });
      setIsAddDialogOpen(false);
    } catch (error) {
      console.error("Error adding advertisement:", error);
    }
  };

  const handleAddAdvertisement = async () => {
    if (!newAd.title || !newAd.image || !newAd.serviceId) {
      console.error("Please fill all fields");
      return;
    }
    
    await postAd(newAd.title, newAd.image, newAd.serviceId);
  };

  const deleteAd = async (id: number) => {
    try {
      await api.delete(`/landing/advertisement`, { data: { id } });
      fetchAdvertisements();
    } catch (error) {
      console.error("Error deleting advertisement:", error);
    }
  };

  const handleDeleteAd = async (id: number, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent opening the dialog
    await deleteAd(id);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewAd({ ...newAd, image: file });
    }
  };

  const getImagePreviewUrl = (file:  any):any => {
    if (!file) return null;
    return URL.createObjectURL(file);
  };

  const handleServiceChange = (value: string) => {
    setNewAd({ ...newAd, serviceId: value });
  };

  const resetNewAd = () => {
    setNewAd({ title: "", image: null, serviceId: "" });
  };

  useEffect(() => {
    fetchAdvertisements();
    fetchService();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold">Advertisements</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              resetNewAd();
              setIsAddDialogOpen(true);
            }}>
              Add Advertisement
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[70vw] w-full">
            <DialogHeader>
              <DialogTitle>Add New Advertisement</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Title"
                value={newAd.title}
                onChange={(e) => setNewAd({ ...newAd, title: e.target.value })}
              />
              
              <div>
                <label className="block text-sm font-medium mb-2">Select Service</label>
                <Select value={newAd.serviceId} onValueChange={handleServiceChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services?.map((service) => (
                      <SelectItem key={service.id} value={service.id.toString()}>
                        {service.serviceType || service.heading || `Service ${service.id}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upload Image</label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {newAd.image && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-500 mb-2">
                      Selected: {newAd.image.name}
                    </p>
                    <div className="border rounded-lg p-2 bg-gray-50">
                      <img
                        src={getImagePreviewUrl(newAd.image)}
                        alt="Preview"
                        className="max-w-full h-32 object-contain mx-auto rounded"
                        onLoad={() => {
                          // Clean up the object URL after image loads to prevent memory leaks
                          const url = getImagePreviewUrl(newAd.image);
                          if (url) setTimeout(() => URL.revokeObjectURL(url), 1000);
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <Button 
                onClick={handleAddAdvertisement} 
                className="w-full"
                disabled={!newAd.title || !newAd.image || !newAd.serviceId}
              >
                Submit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Ads Grid */}
      <div className="p-6 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {advertisements.length == 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No advertisements found.
          </p>
        ) : (
          advertisements.map(
            (ad: { title: string; image: string; id: number;Service:any }, index) => (
              <div 
                key={ad.id || index} 
                className="bg-white rounded-2xl shadow hover:shadow-lg cursor-pointer overflow-hidden relative group"
                onClick={() => setSelectedAd(ad)}
              >
                {/* Delete Button */}
                <button
                  onClick={(e) => handleDeleteAd(ad.id, e)}
                  className="absolute top-2 right-2 z-10 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-label="Delete advertisement"
                >
                  <X size={16} />
                </button>

                {ad.image && (
                  <img
                    src={ad.image}
                    alt={ad.title}
                    className="w-full h-40 object-cover"
                  />
                )}
                <div className="p-4">
                  <h2 className="">{ad.title}</h2>
                  <Badge>{ad.Service.serviceType}</Badge>
                </div>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
};

export default Advertisement;