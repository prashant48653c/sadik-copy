"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Globe } from "lucide-react"
import toast from "react-hot-toast"
import api from "@/lib/axios"

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" }) // clear error while typing
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!form.fullName.trim() || form.fullName.length < 3) {
      newErrors.fullName = "Full Name must be at least 3 characters"
    }

    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be a valid 10-digit number"
    }

    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address"
    }

    if (!form.message.trim() || form.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      const response = await api.post("/landing/feedback", form)
      if (response.status === 200) {
        toast.success("Email sent successfully!")
        setForm({ fullName: "", phone: "", email: "", message: "" })
      } else {
        toast.error("Failed to send message.")
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-64 sm:h-80 md:h-80 overflow-hidden">
        <Image
          src="/contact.jpg"
          alt="Contact us through phone, email, and mobile"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/20" />
      </div>

      <div className="w-full flex flex-col items-center">
        <div className="container w-11/12 mx-auto px-2 sm:px-6 py-8 sm:py-12 -mt-8 relative z-10">
          <div className="mb-6 sm:mb-8">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
              Contact Us
            </Badge>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Contact Form */}
            <div className="bg-[#0099BA] rounded-lg p-6 sm:p-8 text-white">
              <div className="bg-white rounded-lg p-4 mb-4 sm:mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-900 font-medium text-sm sm:text-base">How To Find Us</span>
              </div>

              <div className="mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm mb-2 opacity-90">FEEDBACK</p>
                <h2 className="text-xl sm:text-2xl font-bold">SEND YOUR MESSAGE</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <Input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    className="bg-white border-0 text-gray-900 placeholder:text-gray-500 text-sm sm:text-base"
                  />
                  {errors.fullName && <p className="text-red-200 text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Contact Number"
                    value={form.phone}
                    onChange={handleChange}
                    className="bg-white border-0 text-gray-900 placeholder:text-gray-500 text-sm sm:text-base"
                  />
                  {errors.phone && <p className="text-red-200 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="bg-white border-0 text-gray-900 placeholder:text-gray-500 text-sm sm:text-base"
                  />
                  {errors.email && <p className="text-red-200 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <Textarea
                    name="message"
                    placeholder="Message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="bg-white border-0 text-gray-900 placeholder:text-gray-500 resize-none text-sm sm:text-base"
                  />
                  {errors.message && <p className="text-red-200 text-xs mt-1">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  className="bg-white text-cyan-500 hover:bg-gray-100 font-semibold px-6 sm:px-8 py-2 rounded text-sm sm:text-base"
                >
                  SUBMIT
                </Button>
              </form>
            </div>

          <div className="bg-white rounded-lg p-4 sm:p-8 shadow-sm">
  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">HEAD OFFICE</h3>

  <div className="space-y-4 sm:space-y-6">
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
        <MapPin className="w-4 h-4 text-white" />
      </div>
      <p className="text-gray-900 font-medium text-base sm:text-lg">Samakushi-26, Kathmandu, Nepal</p>
    </div>

    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
        <Phone className="w-4 h-4 text-white" />
      </div>
      <p className="text-gray-900 font-medium text-base sm:text-lg">+977 9841992641</p>
    </div>

    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
        <Mail className="w-4 h-4 text-white" />
      </div>
      <div>
        <p className="text-gray-900 font-medium text-base sm:text-lg">info@sadiksha.com.np</p>
        <p className="text-gray-900 font-medium text-base sm:text-lg">hr@sadiksha.com.np</p>
      </div>
    </div>

    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
        <Globe className="w-4 h-4 text-white" />
      </div>
      <p className="text-gray-900 font-medium text-base sm:text-lg">http://www.sadiksha.com.np</p>
    </div>
  </div>

  <div className="mt-6 sm:mt-8 bg-gray-100 rounded-lg h-40 sm:h-48 flex items-center justify-center">
    <div className="text-center text-gray-500">
      <MapPin className="w-8 sm:w-10 h-8 sm:h-10 mx-auto mb-2" />
      <p className="text-sm sm:text-base">Interactive Map</p>
      <p className="text-xs sm:text-sm">Samakushi-26, Kathmandu</p>
    </div>
  </div>
</div>

          </div>
        </div>
      </div>
    </div>
  )
}
