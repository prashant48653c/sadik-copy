"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, Upload, Image as ImageIcon, FileText, Star, Zap } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: FormData) => void;
}

interface Specialization {
  title: string;
  description: string;
}

export function ServiceModal({ isOpen, onClose, onSave }: ServiceModalProps) {
  const [serviceType, setServiceType] = useState("");
  const [heading, setHeading] = useState("");
  const [subheading, setSubheading] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);
  const [benefits, setBenefits] = useState<string[]>([""]);
  const [specializations, setSpecializations] = useState<Specialization[]>([
    { title: "", description: "" }
  ]);
  
  const [mainImage, setMainImage] = useState<File | null>(null);
  const [secondaryImage, setSecondaryImage] = useState<File | null>(null);
  const [miniImages, setMiniImages] = useState<File[]>([]);
  
  const [mainImagePreview, setMainImagePreview] = useState<string>("");
  const [secondaryImagePreview, setSecondaryImagePreview] = useState<string>("");
  const [miniImagePreviews, setMiniImagePreviews] = useState<string[]>([]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'main' | 'secondary' | 'mini'
  ) => {
    const files = e.target.files;
    if (!files) return;

    if (type === 'main') {
      const file = files[0];
      setMainImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setMainImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else if (type === 'secondary') {
      const file = files[0];
      setSecondaryImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setSecondaryImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else if (type === 'mini') {
      const fileArray = Array.from(files);
      setMiniImages(fileArray);
      
      const previews: string[] = [];
      fileArray.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          previews[index] = e.target?.result as string;
          if (previews.length === fileArray.length) {
            setMiniImagePreviews([...previews]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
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
    setBenefits([...benefits, ""]);
  };

  const removeBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const updateBenefit = (index: number, value: string) => {
    const newBenefits = [...benefits];
    newBenefits[index] = value;
    setBenefits(newBenefits);
  };

  const addSpecialization = () => {
    setSpecializations([...specializations, { title: "", description: "" }]);
  };

  const removeSpecialization = (index: number) => {
    setSpecializations(specializations.filter((_, i) => i !== index));
  };

  const updateSpecialization = (index: number, field: 'title' | 'description', value: string) => {
    const newSpecializations = [...specializations];
    newSpecializations[index][field] = value;
    setSpecializations(newSpecializations);
  };

  const resetForm = () => {
    setServiceType("");
    setHeading("");
    setSubheading("");
    setFeatures([""]);
    setBenefits([""]);
    setSpecializations([{ title: "", description: "" }]);
    setMainImage(null);
    setSecondaryImage(null);
    setMiniImages([]);
    setMainImagePreview("");
    setSecondaryImagePreview("");
    setMiniImagePreviews([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mainImage || !secondaryImage) {
      return toast.error("Please upload both main and secondary images");
    }

    const formdata = new FormData();
    formdata.append("serviceType", serviceType);
    formdata.append("heading", heading);
    formdata.append("subheading", subheading);
    
    // Filter out empty features and benefits
    const filteredFeatures = features.filter(f => f.trim() !== "");
    const filteredBenefits = benefits.filter(b => b.trim() !== "");
    const filteredSpecializations = specializations.filter(s => s.title.trim() !== "" && s.description.trim() !== "");
    
    formdata.append("feature", JSON.stringify(filteredFeatures));
    formdata.append("benefit", JSON.stringify(filteredBenefits));
    formdata.append("specialization", JSON.stringify(filteredSpecializations));
    
    formdata.append("image", mainImage);
    formdata.append("image2", secondaryImage);
    
    // Add mini images
    miniImages.forEach((image, index) => {
      formdata.append("miniImage", image);
    });

    onSave(formdata);
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-5xl max-h-[85vh] overflow-y-auto">
        <DialogHeader className="pb-6 border-b">
          <DialogTitle className="text-2xl font-bold text-center">Create New Service</DialogTitle>
          <p className="text-sm text-muted-foreground text-center">Fill in the details to create a new service offering</p>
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
                <Label htmlFor="serviceType" className="text-sm font-medium flex items-center gap-2">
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
                <Label htmlFor="heading" className="text-sm font-medium flex items-center gap-2">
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
              <Label htmlFor="subheading" className="text-sm font-medium flex items-center gap-2">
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
                <span className="text-sm text-muted-foreground">({features.filter(f => f.trim()).length} items)</span>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={addFeature} className="h-9">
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
                    placeholder={`Feature ${index + 1} - What makes this service special?`}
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
                <span className="text-sm text-muted-foreground">({benefits.filter(b => b.trim()).length} items)</span>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={addBenefit} className="h-9">
                <Plus className="h-4 w-4 mr-1" />
                Add Benefit
              </Button>
            </div>
            
            <div className="grid gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-sm font-medium text-green-600">
                    {index + 1}
                  </div>
                  <Input
                    value={benefit}
                    onChange={(e) => updateBenefit(index, e.target.value)}
                    placeholder={`Benefit ${index + 1} - How does this help customers?`}
                    className="flex-1"
                  />
                  {benefits.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBenefit(index)}
                      className="h-9 w-9 p-0 hover:bg-red-50 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Specializations Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-semibold">Specializations</h3>
                <span className="text-sm text-muted-foreground">({specializations.filter(s => s.title.trim() && s.description.trim()).length} items)</span>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={addSpecialization} className="h-9">
                <Plus className="h-4 w-4 mr-1" />
                Add Specialization
              </Button>
            </div>
            
            <div className="grid gap-4">
              {specializations.map((spec, index) => (
                <div key={index} className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-sm font-medium text-purple-600">
                        {index + 1}
                      </div>
                      <Label className="text-sm font-medium">Specialization {index + 1}</Label>
                    </div>
                    {specializations.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSpecialization(index)}
                        className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-500"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <Input
                      value={spec.title}
                      onChange={(e) => updateSpecialization(index, 'title', e.target.value)}
                      placeholder="Specialization title (e.g., SEO Optimization)"
                      className="font-medium"
                    />
                    <Textarea
                      value={spec.description}
                      onChange={(e) => updateSpecialization(index, 'description', e.target.value)}
                      placeholder="Detailed description of this specialization..."
                      rows={3}
                      className="resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="h-5 w-5 text-blue-500" />
              <h3 className="text-lg font-semibold">Images</h3>
            </div>
            
            {/* Main and Secondary Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="mainImage" className="text-sm font-medium flex items-center gap-2">
                  Main Image <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="mainImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'main')}
                    className="hidden"
                    required
                  />
                  <Label
                    htmlFor="mainImage"
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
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
                        <p className="text-sm text-gray-500">Click to upload main image</p>
                      </div>
                    )}
                  </Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="secondaryImage" className="text-sm font-medium flex items-center gap-2">
                  Secondary Image <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="secondaryImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'secondary')}
                    className="hidden"
                    required
                  />
                  <Label
                    htmlFor="secondaryImage"
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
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
                        <p className="text-sm text-gray-500">Click to upload secondary image</p>
                      </div>
                    )}
                  </Label>
                </div>
              </div>
            </div>

            {/* Mini Images */}
            <div className="space-y-3">
              <Label htmlFor="miniImages" className="text-sm font-medium flex items-center gap-2">
                Mini Images <span className="text-sm text-muted-foreground">(Optional - Max 10)</span>
              </Label>
              <div className="relative">
                <Input
                  id="miniImages"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleFileChange(e, 'mini')}
                  className="hidden"
                />
                <Label
                  htmlFor="miniImages"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                >
                  <Upload className="h-6 w-6 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">Click to upload mini images</p>
                  <p className="text-xs text-gray-400">Multiple files supported</p>
                </Label>
              </div>
              
              {miniImagePreviews.length > 0 && (
                <div className="grid grid-cols-5 gap-3 mt-4">
                  {miniImagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <div className="relative w-full h-20 rounded-lg overflow-hidden">
                        <Image
                          src={preview}
                          alt={`Mini image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button type="button" variant="outline" onClick={handleClose} className="px-6">
              Cancel
            </Button>
            <Button type="submit" className="px-6 bg-blue-600 hover:bg-blue-700">
              Create Service
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}