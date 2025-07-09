"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Partner {
  id: string
  name: string
  image: string
}

interface PartnerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (partner: Omit<Partner, "id">) => void
  partner?: Partner | null
}

export function PartnerModal({ isOpen, onClose, onSave, partner }: PartnerModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
  })

  useEffect(() => {
    if (partner) {
      setFormData({
        name: partner.name,
        image: partner.image,
      })
    } else {
      setFormData({
        name: "",
        image: "",
      })
    }
  }, [partner])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{partner ? "Edit Partner" : "Add New Partner"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Partner Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter partner name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Logo URL</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="Enter logo URL"
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{partner ? "Update" : "Create"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
