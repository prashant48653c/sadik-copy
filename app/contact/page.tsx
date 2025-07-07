import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Globe } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen  bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 overflow-hidden">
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
      {/* Contact Section */}
      <div className="container w-11/12 mx-auto px-4 py-12 -mt-8 relative z-10">
        <div className="mb-8">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
            Contact Us
          </Badge>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-[#0099BA] rounded-lg p-8 text-white">
            <div className="bg-white rounded-lg p-4 mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-900 font-medium">How To Find Us</span>
            </div>

            <div className="mb-6">
              <p className="text-sm mb-2 opacity-90">FEEDBACK</p>
              <h2 className="text-2xl font-bold">SEND YOUR MESSAGE</h2>
            </div>

            <form className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="Full Name"
                  className="bg-white border-0 text-gray-900 placeholder:text-gray-500"
                />
              </div>

              <div>
                <Input
                  type="tel"
                  placeholder="Contact Number"
                  className="bg-white border-0 text-gray-900 placeholder:text-gray-500"
                />
              </div>

              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-white border-0 text-gray-900 placeholder:text-gray-500"
                />
              </div>

              <div>
                <Textarea
                  placeholder="Message"
                  rows={4}
                  className="bg-white border-0 text-gray-900 placeholder:text-gray-500 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="bg-white text-cyan-500 hover:bg-gray-100 font-semibold px-8 py-2 rounded"
              >
                SUBMIT
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-8">HEAD OFFICE</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium">Samakushi-26, Kathmandu, Nepal</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium">+977 9851000327</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium">info@sadiksha.com.np</p>
                  <p className="text-gray-900 font-medium">md@sadiksha.com.np</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Globe className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium">http://www.sadiksha.com.np</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-gray-100 rounded-lg h-48 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Interactive Map</p>
                <p className="text-xs">Samakushi-26, Kathmandu</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}
