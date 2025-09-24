"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Edit, Trash2, Eye, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ServiceModal } from "@/components/dashboard/service-modal";
import {
  Service,
  getService,
  createService,
  deleteService,
  updateService,
} from "@/service/service";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui/spinner";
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
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ServiceEditModel } from "@/components/dashboard/service-edit-model";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  async function fetchService() {
    try {
      setLoading(true);
      const response = await getService();
      if (response) {
        setServices(response);
      }
    } catch (error) {
      toast.error("Failed to fetch services");
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchService();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      const success = await deleteService(id);
      if (success) {
        await fetchService();
        toast.success("Service deleted successfully");
      } else {
        toast.error("Failed to delete service");
      }
    } catch (error) {
      toast.error("Failed to delete service");
      console.error("Error deleting service:", error);
    } finally {
      setLoading(false);
    }
  };
  const updateSpecialization=async()=>{
 await fetchService();
  }

  const handleSave = async (serviceData: FormData) => {
    setIsModalOpen(false);
    setLoading(true);

    try {
      const success = await createService(serviceData);
      if (success) {
        await fetchService();
        toast.success("Service created successfully");
      } else {
        toast.error("Failed to create service");
      }
    } catch (error) {
      toast.error("Service creation failed");
      console.error("Error creating service:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleUpdate = async (serviceData: FormData, id: number) => {
    setIsEditModalOpen(false);
    setLoading(true);

    try {
      const success = await updateService(serviceData, id);
      if (success) {
        await fetchService();
        toast.success("Service updated successfully");
      } else {
        toast.error("Failed to update service");
      }
    } catch (error) {
      toast.error("Service update failed");
      console.error("Error updating service:", error);
    } finally {
      setLoading(false);
    }
  };

  const ServiceDetailModal = ({ service }: { service: Service }) => {
    console.log(service);
    return (
      <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{service.heading}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium">Service Type</h4>
              <Badge variant="secondary">{service.serviceType}</Badge>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Subheading</h4>
              <p className="text-sm text-muted-foreground">
                {service.subheading}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium">Features</h4>
              <ul className="text-sm space-y-1">
                {service.feature?.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Benefits</h4>
              <ul className="text-sm space-y-1">
                {service.benefit?.map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {benefit.subtitle}
                    {benefit.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Specializations</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.specialization?.map((spec, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <h5 className="font-medium text-sm">{spec.title}</h5>
                  <p className="text-xs text-muted-foreground mt-1">
                    {spec?.description}
                  </p>
                  <img src={spec.image} className="w-20 h-20" alt="" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Images</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Main Image</p>
                <div className="relative w-full h-32">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt="Main image"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Secondary Image</p>
                <div className="relative w-full h-32">
                  <Image
                    src={service.image2 || "/placeholder.svg"}
                    alt="Secondary image"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Tertiary Image</p>
                <div className="relative w-full h-32">
                  <Image
                    src={service.image3 || "/placeholder.svg"}
                    alt="Tertiary image"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Services Management</h1>
            <p className="text-muted-foreground">
              Manage your service offerings
            </p>
          </div>
          <Button disabled>
            <Plus className="mr-2 h-4 w-4" />
            Add Service
          </Button>
        </div>
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      </div>
    );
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

      {services.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No services found</p>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Service
          </Button>
        </div>
      ) : (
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
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="secondary">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </DialogTrigger>
                      <ServiceDetailModal service={service} />
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          onClick={() => {
                            setSelectedService(service);
                            setIsEditModalOpen(!isEditModalOpen);
                          }}
                          size="sm"
                          variant="default"
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>
                      </DialogTrigger>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete the service "{service.serviceType}" and all
                            its associated data.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(Number(service.id))}
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
              <CardHeader>
                <CardTitle className="text-lg">{service.serviceType}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {service.heading}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {service.feature?.slice(0, 2).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {service.feature && service.feature.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{service.feature.length - 2} more
                    </Badge>
                  )}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />
      <ServiceEditModel
        service={selectedService}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleUpdate}
        onUpdateSpecialization={updateSpecialization}
      />
    </div>
  );
}
