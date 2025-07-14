"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import toast from "react-hot-toast"
interface BannerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (banner:FormData) => void
}

export function BannerModal({ isOpen, onClose, onSave }: BannerModalProps) {
  const [file,setfile]=useState<File|null>()
 



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formdata=new FormData()
    if(!file)return toast.error("you must upload banner!")
    formdata.append("image",file)
    onSave(formdata)
  }
   const handleFileChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
           if(e.target.files){
             setfile(e.target.files[0]);
           }
          }
    

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Banner</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image">Image</Label>
            <Input
             id="blogImage"
             type="file"
             onChange={handleFileChange}
             placeholder=" image URL"/>  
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
