"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, Briefcase, Globe, Users, Database } from "lucide-react"

interface StatsData {
  id: number
  years: number
  placements: number
  services: number
  countriesServed: number
  team: number
  database: number
  createdAt: string
  updatedAt: string
}

interface StatsModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (stats: Omit<StatsData, "id" | "createdAt" | "updatedAt">) => void
  stats: StatsData
}

export function StatsModal({ isOpen, onClose, onSave, stats }: StatsModalProps) {
  const [formData, setFormData] = useState({
    years: 0,
    placements: 0,
    services: 0,
    countriesServed: 0,
    team: 0,
    database: 0,
  })

  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (stats) {
      setFormData({
        years: stats.years,
        placements: stats.placements,
        services: stats.services,
        countriesServed: stats.countriesServed,
        team: stats.team,
        database: stats.database,
      })
    }
  }, [stats])

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof typeof formData, string>> = {}

    Object.entries(formData).forEach(([key, value]) => {
      if (value < 0) {
        newErrors[key as keyof typeof formData] = "Value cannot be negative"
      }
      if (!Number.isInteger(value)) {
        newErrors[key as keyof typeof formData] = "Value must be a whole number"
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setIsSubmitting(true)
      try {
        await onSave(formData)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleInputChange = (key: keyof typeof formData, value: string) => {
    const numValue = Number.parseInt(value) || 0
    setFormData({ ...formData, [key]: numValue })

    if (errors[key]) {
      setErrors({ ...errors, [key]: undefined })
    }
  }

  const statsFields = [
    {
      key: "years" as keyof typeof formData,
      label: "Years",
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      key: "placements" as keyof typeof formData,
      label: "Successful",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      key: "services" as keyof typeof formData,
      label: "Services",
      icon: Briefcase,
      color: "text-purple-600",
    },
    {
      key: "countriesServed" as keyof typeof formData,
      label: "Countries Served",
      icon: Globe,
      color: "text-orange-600",
    },
    {
      key: "team" as keyof typeof formData,
      label: "Team Members",
      icon: Users,
      color: "text-pink-600",
    },
    {
      key: "database" as keyof typeof formData,
      label: "Database",
      icon: Database,
      color: "text-indigo-600",
    },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Company Statistics</DialogTitle>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Badge variant="outline">ID: {stats.id}</Badge>
            <span>Last Updated: {new Date(stats.updatedAt).toLocaleDateString()}</span>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6">
            {statsFields.map((field, index) => (
              <div key={field.key}>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <field.icon className={`h-4 w-4 ${field.color}`} />
                    </div>
                    <div className="flex-1">
                      <Label htmlFor={field.key} className="text-sm font-medium">
                        {field.label}
                      </Label>
                    </div>
                  </div>

                  <Input
                    id={field.key}
                    type="number"
                    min="0"
                    value={formData[field.key]}
                    onChange={(e) => handleInputChange(field.key, e.target.value)}
                    className={errors[field.key] ? "border-red-500" : ""}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    disabled={isSubmitting}
                  />

                  {errors[field.key] && <p className="text-xs text-red-500">{errors[field.key]}</p>}
                </div>

                {index < statsFields.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>

          {/* Preview Section */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <h4 className="font-medium mb-3">Preview</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {statsFields.map((field) => (
                <div key={field.key} className="flex items-center space-x-2">
                  <field.icon className={`h-3 w-3 ${field.color}`} />
                  <span className="text-muted-foreground">{field.label}:</span>
                  <span className="font-medium">{formData[field.key].toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

      

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update Statistics"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
