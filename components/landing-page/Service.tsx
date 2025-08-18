'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from 'react'
import { getService, Service as ServiceType } from '@/service/service'

const Service = () => {
  const [services, setServices] = useState<ServiceType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getService()
        setServices(data)
        
      } catch (error) {
        console.error('Error fetching services:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  if (loading) {
    return (
      <section className="dark-blue-bg w-full flex flex-col items-center justify-center py-16">
        <div className="container mx-auto w-11/12">
          <div className="py-8 mb-10">
            <div className="relative inline-block">
              <h2 className="text-white text-2xl sm:text-4xl font-bold relative z-10">
                Our Services
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[...Array(6)].map((_, index) => (
              <Card key={index} className="rounded-lg border-none shadow-md overflow-hidden p-0 m-0 animate-pulse">
                <CardContent className="p-0">
                  <div className="h-32 bg-gray-300"></div>
                  <div className="py-4 text-center">
                    <div className="h-4 bg-gray-300 rounded mx-auto w-3/4"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="dark-blue-bg w-full flex flex-col items-center justify-center py-16">
      <div className="container mx-auto w-11/12">
        <div className="py-8 mb-10">
          <div className="relative inline-block">
            <h2 className="text-white text-4xl font-bold relative z-10">
              Our Services
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {services.map((service) => (
            <Link key={service.id} href={`/service/${service.id}`}>
              <Card className="rounded-lg h-48 border-none shadow-md overflow-hidden p-0 m-0 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <div className="h-32">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.serviceType}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                  <div className="py-4 text-center">
                    <h3 className="font-semibold text-gray-800 capitalize">
                      {service.serviceType}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Service