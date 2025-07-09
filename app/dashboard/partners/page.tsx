"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PartnerModal } from "@/components/dashboard/partner-modal"

interface Partner {
  id: string
  name: string
  image: string
}

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([
    {
      id: "1",
      name: "Partner Company 1",
      image: "/placeholder.svg?height=100&width=200",
    },
    {
      id: "2",
      name: "Partner Company 2",
      image: "/placeholder.svg?height=100&width=200",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null)

  const handleEdit = (partner: Partner) => {
    setEditingPartner(partner)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setPartners(partners.filter((partner) => partner.id !== id))
  }

  const handleSave = (partnerData: Omit<Partner, "id">) => {
    if (editingPartner) {
      setPartners(
        partners.map((partner) =>
          partner.id === editingPartner.id ? { ...partnerData, id: editingPartner.id } : partner,
        ),
      )
    } else {
      setPartners([...partners, { ...partnerData, id: Date.now().toString() }])
    }
    setIsModalOpen(false)
    setEditingPartner(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Partners Management</h1>
          <p className="text-muted-foreground">Manage your business partners</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Partner
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
        {partners.map((partner) => (
          <Card key={partner.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <Image
                  src={partner.image || "/placeholder.svg"}
                  alt={partner.name}
                  width={200}
                  height={100}
                  className="w-full h-24 object-contain bg-gray-50 p-4"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(partner)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(partner.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm text-center">{partner.name}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <PartnerModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingPartner(null)
        }}
        onSave={handleSave}
        partner={editingPartner}
      />
    </div>
  )
}
