"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import toast from "react-hot-toast"

interface PartnerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (partner:FormData) => void
}

export function PartnerModal({ isOpen, onClose, onSave,  }: PartnerModalProps) {
 const [File,setFile]=useState<File|null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
   if(!File)return toast.error("please upload image")
    const formdata=new FormData();
    formdata.append("image",File)
    onSave(formdata)
  }
   function fileUpload(e:React.ChangeEvent<HTMLInputElement>){
    if(e.target.files){
      setFile(e.target.files[0])
      console.log("ya samma aaxa hai "+e.target.files[0])
    }
   }
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Partner</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
         
          <div className="space-y-2">
            <Label htmlFor="image">Logo URL</Label>
            <Input
              id="image"
              type="file"
              onChange={fileUpload}
              placeholder="Enter logo URL"
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Create</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
