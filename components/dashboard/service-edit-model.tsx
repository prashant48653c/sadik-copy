"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  X,
  Upload,
  Image as ImageIcon,
  FileText,
  Star,
  Zap,
  Camera,
  CheckCircle,
  Edit,
} from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";
import {
  deleteSpecialization,
  getService,
  Service,
  updateSpecialization,
  uploadSpecializationOnService,
} from "@/service/service";
import axios from "axios";

interface ServiceModalProps {
  service: Service | any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: FormData, id: number) => void;
  onUpdateSpecialization: (
   
  ) => void; // New prop
} 

interface Specialization {
  id?: string; // Add ID for existing specializations
  title: string;
  description: string;
  miniImage: File | string | null;
  miniImagePreview: string;
}

interface Benefit {
  title: string;
  subtitle: string;
}

export function ServiceEditModel({
  service,
  isOpen,
  onClose,
  onSave,
  onUpdateSpecialization,
}: ServiceModalProps) {
  const [serviceType, setServiceType] = useState("");
  const [heading, setHeading] = useState("");
  const [subheading, setSubheading] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);
  const [benefits, setBenefits] = useState<Benefit[]>([
    { title: "", subtitle: "" },
  ]);
  const [specializations, setSpecializations] = useState<Specialization[]>([
    { title: "", description: "", miniImage: null, miniImagePreview: "" },
  ]);

  const [mainImage, setMainImage] = useState<File | string | null>(null);
  const [secondaryImage, setSecondaryImage] = useState<File | string | null>(
    null
  );
  const [thirdImage, setThirdImage] = useState<File | string | null>(null);

  const [mainImagePreview, setMainImagePreview] = useState<string>("");
  const [secondaryImagePreview, setSecondaryImagePreview] =
    useState<string>("");
  const [thirdImagePreview, setThirdImagePreview] = useState<string>("");

  // Loading states for individual specialization updates
  const [specializationUpdating, setSpecializationUpdating] = useState<{
    [key: string]: boolean;
  }>({});

  const uploadSpecialization = async (spec: Specialization) => {
    const serviceId = service.id;
    const formdata = new FormData();
    formdata.append("title", spec.title);
    formdata.append("description", spec.description);
    if (spec.miniImage) formdata.append("image", spec.miniImage);
    try {
      await uploadSpecializationOnService(formdata, serviceId);
      toast.success("Specialization has been updated");
    } catch (error) {
      toast.error("Cannot add the specialization!");
      console.error(error);
    }finally{
      onUpdateSpecialization()
    }
  };
  // Populate form with existing service data
  useEffect(() => {
    if (service && isOpen) {
      setServiceType(service.serviceType || "");
      setHeading(service.heading || "");
      setSubheading(service.subheading || "");

      // Set features
      setFeatures(
        service.feature && service.feature.length > 0 ? service.feature : [""]
      );

      // Set benefits
      try {
        const parsedBenefits =
          typeof service.benefit === "string"
            ? JSON.parse(service.benefit)
            : service.benefit;
        setBenefits(
          parsedBenefits && parsedBenefits.length > 0
            ? parsedBenefits
            : [{ title: "", subtitle: "" }]
        );
      } catch (error) {
        setBenefits([{ title: "", subtitle: "" }]);
      }

      // Set specializations
      try {
        const parsedSpecializations =
          typeof service.specialization === "string"
            ? JSON.parse(service.specialization)
            : service.specialization;

        if (parsedSpecializations && parsedSpecializations.length > 0) {
          setSpecializations(
            parsedSpecializations.map((spec: any, index: number) => ({
              id: spec.id || `temp-${index}`, // Use existing ID or create temp ID
              title: spec.title || "",
              description: spec.description || "",
              image: spec.image || null,
              miniImagePreview: spec.image || "",
            }))
          );
        } else {
          setSpecializations([
            {
              title: "",
              description: "",
              miniImage: null,
              miniImagePreview: "",
            },
          ]);
        }
      } catch (error) {
        setSpecializations([
          { title: "", description: "", miniImage: null, miniImagePreview: "" },
        ]);
      }

      // Set main images
      setMainImage(service.image || null);
      setMainImagePreview(service.image || "");

      setSecondaryImage(service.image2 || null);
      setSecondaryImagePreview(service.image2 || "");

      setThirdImage(service.image3 || null);
      setThirdImagePreview(service.image3 || "");
    }
  }, [service, isOpen]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "main" | "secondary" | "third"
  ) => {
    const files = e.target.files;
    if (!files) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const preview = e.target?.result as string;

      if (type === "main") {
        setMainImage(file);
        setMainImagePreview(preview);
      } else if (type === "secondary") {
        setSecondaryImage(file);
        setSecondaryImagePreview(preview);
      } else if (type === "third") {
        setThirdImage(file);
        setThirdImagePreview(preview);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleSpecializationImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const files = e.target.files;
    if (!files || !files[0]) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = e.target?.result as string;
      const newSpecializations = [...specializations];
      newSpecializations[index].miniImage = file;
      newSpecializations[index].miniImagePreview = preview;
      setSpecializations(newSpecializations);
    };
    reader.readAsDataURL(file);
  };

  const removeMiniImage = (index: number) => {
    const newSpecializations = [...specializations];
    newSpecializations[index].miniImage = null;
    newSpecializations[index].miniImagePreview = "";
    setSpecializations(newSpecializations);
  };

  const addFeature = () => {
    setFeatures([...features, ""]);
  };

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const addBenefit = () => {
    setBenefits([...benefits, { title: "", subtitle: "" }]);
  };

  const removeBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const updateBenefit = (
    index: number,
    field: "title" | "subtitle",
    value: string
  ) => {
    const newBenefits = [...benefits];
    newBenefits[index][field] = value;
    setBenefits(newBenefits);
  };

  const addSpecialization = () => {
    setSpecializations([
      ...specializations,
      { title: "", description: "", miniImage: null, miniImagePreview: "" },
    ]);
  };

  const removeSpecialization = async (index: number, id: any) => {
    try {
       await deleteSpecialization(id);
       
    setSpecializations(specializations.filter((_, i) => i !== index));
    toast.success("Specialization has been deleted!")
    } catch (error) {
    toast.success("Specialization was not deleted!")
      
    }
   
  };

  const updateSpecializations = (
    index: number,
    field: "title" | "description",
    value: string
  ) => {
    const newSpecializations = [...specializations];

    newSpecializations[index][field] = value;
    setSpecializations(newSpecializations);
  };

  const handleSpecializationUpdate = async (index: number) => {
    const spec = specializations[index];

    const formdata = new FormData();
    formdata.append("title", spec.title);
    formdata.append("description", spec.description);
    if (spec.miniImage instanceof File)
      formdata.append("image", spec?.miniImage);

    const result = await updateSpecialization(formdata, spec.id as any);
    if (!result) {
      toast.error("Specialization update failed");
    } else {
      toast.success("Specialization was updated");
      onClose()
    }
    if (!spec.title.trim() || !spec.description.trim()) {
      toast.error("Please fill in both title and description");
      return;
    }

    if (!spec.id) {
      toast.error("Cannot update specialization without ID");
      return;
    }
    await getService();
    setSpecializationUpdating((prev) => ({ ...prev, [spec.id!]: false }));
  };

  const resetForm = () => {
    setServiceType("");
    setHeading("");
    setSubheading("");
    setFeatures([""]);
    setBenefits([{ title: "", subtitle: "" }]);
    setSpecializations([
      { title: "", description: "", miniImage: null, miniImagePreview: "" },
    ]);
    setMainImage(null);
    setSecondaryImage(null);
    setThirdImage(null);
    setMainImagePreview("");
    setSecondaryImagePreview("");
    setThirdImagePreview("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!mainImage || !secondaryImage || !thirdImage) {
      return toast.error(
        "Please ensure all main, secondary and third images are provided"
      );
    }

    const formdata = new FormData();
    formdata.append("serviceType", serviceType);
    formdata.append("heading", heading);
    formdata.append("subheading", subheading);

    // Filter out empty features and benefits
    const filteredFeatures = features.filter((f) => f.trim() !== "");
    const filteredBenefits = benefits.filter(
      (b) => b.title.trim() !== "" && b.subtitle.trim() !== ""
    );

    formdata.append("feature", JSON.stringify(filteredFeatures));
    formdata.append("benefit", JSON.stringify(filteredBenefits));

    // Note: We're excluding specializations from the main service update
    // as they will be handled separately

    // Handle main images
    if (mainImage instanceof File) {
      formdata.append("image", mainImage);
    } else if (typeof mainImage === "string") {
      formdata.append("image", mainImage);
    }

    if (secondaryImage instanceof File) {
      formdata.append("image2", secondaryImage);
    } else if (typeof secondaryImage === "string") {
      formdata.append("image2", secondaryImage);
    }

    if (thirdImage instanceof File) {
      formdata.append("image3", thirdImage);
    } else if (typeof thirdImage === "string") {
      formdata.append("image3", thirdImage);
    }

    onSave(formdata, service?.id);
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-6 border-b">
          <DialogTitle className="text-2xl font-bold text-center">
            Edit Service
          </DialogTitle>
          <p className="text-sm text-muted-foreground text-center">
            Update the service details below
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Basic Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label
                  htmlFor="serviceType"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  Service Type <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="serviceType"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  placeholder="e.g., Digital Marketing, Web Development"
                  className="h-11"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="heading"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  Main Heading <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="heading"
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                  placeholder="Enter compelling main heading"
                  className="h-11"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="subheading"
                className="text-sm font-medium flex items-center gap-2"
              >
                Subheading <span className="text-red-500">*</span>
              </Label>
              <Input
                id="subheading"
                value={subheading}
                onChange={(e) => setSubheading(e.target.value)}
                placeholder="Supporting subtitle or description"
                className="h-11"
                required
              />
            </div>
          </div>

          {/* Features Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <h3 className="text-lg font-semibold">Features</h3>
                <span className="text-sm text-muted-foreground">
                  ({features.filter((f) => f.trim()).length} items)
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addFeature}
                className="h-9"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Feature
              </Button>
            </div>

            <div className="grid gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-medium text-blue-600">
                    {index + 1}
                  </div>
                  <Input
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    placeholder={`Feature ${
                      index + 1
                    } - What makes this service special?`}
                    className="flex-1"
                  />
                  {features.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFeature(index)}
                      className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-green-500" />
                <h3 className="text-lg font-semibold">Benefits</h3>
                <span className="text-sm text-muted-foreground">
                  (
                  {
                    benefits.filter((b) => b.title.trim() && b.subtitle.trim())
                      .length
                  }{" "}
                  items)
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addBenefit}
                className="h-9"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Benefit
              </Button>
            </div>

            <div className="grid gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg bg-green-50/30"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-sm font-medium text-green-600">
                        {index + 1}
                      </div>
                      <h4 className="font-medium">Benefit {index + 1}</h4>
                    </div>
                    {benefits.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeBenefit(index)}
                        className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-500 text-gray-400"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Title</Label>
                      <Input
                        value={benefit.title}
                        onChange={(e) =>
                          updateBenefit(index, "title", e.target.value)
                        }
                        placeholder="e.g., Save Time, Satisfaction Guaranteed"
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Subtitle</Label>
                      <Input
                        value={benefit.subtitle}
                        onChange={(e) =>
                          updateBenefit(index, "subtitle", e.target.value)
                        }
                        placeholder="e.g., We complete work in under 2 hours"
                        className="h-10"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specializations Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-semibold">Specializations</h3>
                <span className="text-sm text-muted-foreground">
                  (
                  {
                    specializations.filter(
                      (s) => s.title.trim() && s.description.trim()
                    ).length
                  }{" "}
                  items)
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addSpecialization}
                className="h-9"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Specialization
              </Button>
            </div>

            <div className="grid gap-6">
              {specializations.map((spec, index) => (
                <div
                  key={index}
                  className="relative p-6 border-2 border-dashed border-gray-200 rounded-xl hover:border-purple-300 transition-all duration-200 bg-gradient-to-br from-purple-50/30 to-blue-50/30"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          Specialization {index + 1}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Add details and an image for this specialization
                        </p>
                      </div>
                    </div>
                    {specializations.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSpecialization(index, spec.id)}
                        className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-500 text-gray-400"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Text Content */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          Title <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          value={spec.title}
                          onChange={(e) =>
                            updateSpecializations(
                              index,
                              "title",
                              e.target.value
                            )
                          }
                          placeholder="e.g., SEO Optimization, Social Media Marketing"
                          className="font-medium h-11"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          Description <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          value={spec.description}
                          onChange={(e) =>
                            updateSpecializations(
                              index,
                              "description",
                              e.target.value
                            )
                          }
                          placeholder="Provide detailed description of this specialization, including key benefits and what makes it unique..."
                          rows={4}
                          className="resize-none"
                        />
                      </div>
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Camera className="h-4 w-4" />
                        Specialization Image
                        <span className="text-xs text-gray-500">
                          (Optional)
                        </span>
                      </Label>

                      <div className="relative">
                        <Input
                          id={`miniImage-${index}`}
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleSpecializationImageChange(e, index)
                          }
                          className="hidden"
                        />

                        {spec.miniImagePreview ? (
                          <div className="relative group">
                            <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-gray-200">
                              <Image
                                src={spec.miniImagePreview}
                                alt={`Specialization ${index + 1} image`}
                                fill
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                <div className="flex gap-2">
                                  <Label
                                    htmlFor={`miniImage-${index}`}
                                    className="cursor-pointer bg-white/90 hover:bg-white text-gray-700 p-2 rounded-lg transition-colors"
                                  >
                                    <Upload className="h-4 w-4" />
                                  </Label>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeMiniImage(index)}
                                    className="bg-red-500/90 hover:bg-red-500 text-white p-2 rounded-lg"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center">
                              <CheckCircle className="h-3 w-3" />
                            </div>
                          </div>
                        ) : (
                          <Label
                            htmlFor={`miniImage-${index}`}
                            className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-colors group"
                          >
                            <div className="text-center">
                              <Camera className="h-8 w-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2 transition-colors" />
                              <p className="text-sm text-gray-500 group-hover:text-purple-600 transition-colors">
                                Click to upload image
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                JPG, PNG, or GIF (max 5MB)
                              </p>
                            </div>
                          </Label>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Individual Specialization Update Button */}
                  {spec.id ? (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Button
                        type="button"
                        onClick={() => handleSpecializationUpdate(index)}
                        disabled={
                          specializationUpdating[spec.id] ||
                          !spec.title.trim() ||
                          !spec.description.trim()
                        }
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        {specializationUpdating[spec.id] ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Loading...
                          </>
                        ) : (
                          <>
                            {spec.id && (
                              <>
                                <Edit className="h-4 w-4 mr-2" />
                                Update This Specialization
                              </>
                            )}
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <Button onClick={() => uploadSpecialization(spec)}>
                      Add this specialization
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Images Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Main Images</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label
                  htmlFor="mainImage"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  Main Image <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="mainImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "main")}
                    className="hidden"
                  />
                  <Label
                    htmlFor="mainImage"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    {mainImagePreview ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={mainImagePreview}
                          alt="Main image preview"
                          fill
                          className="object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                          <Upload className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">
                          Click to upload main image
                        </p>
                      </div>
                    )}
                  </Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="secondaryImage"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  Secondary Image <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="secondaryImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "secondary")}
                    className="absolute opacity-0 w-full h-full cursor-pointer"
                    name="secondaryImage"
                  />

                  <Label
                    htmlFor="secondaryImage"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    {secondaryImagePreview ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={secondaryImagePreview}
                          alt="Secondary image preview"
                          fill
                          className="object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                          <Upload className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">
                          Click to upload secondary image
                        </p>
                      </div>
                    )}
                  </Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="thirdImage"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  Tertiary Image <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="thirdImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "third")}
                    className="absolute opacity-0 w-full h-full cursor-pointer" // Use opacity or positioning instead of display: none
                    name="thirdImage"
                  />
                  <Label
                    htmlFor="thirdImage"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    {secondaryImagePreview ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={thirdImagePreview}
                          alt="third image preview"
                          fill
                          className="object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                          <Upload className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">
                          Click to upload tertiary image
                        </p>
                      </div>
                    )}
                  </Label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="px-6"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="px-6 bg-blue-600 hover:bg-blue-700"
            >
              Update Service
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
