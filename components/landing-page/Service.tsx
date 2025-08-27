"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { getService, Service as ServiceType } from "@/service/service"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const Service = () => {
  const [services, setServices] = useState<ServiceType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getService()
        setServices(data)
      } catch (error) {
        console.error("Error fetching services:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchServices()
  }, [])

  return (
    <section className="dark-blue-bg w-full flex flex-col items-center justify-center py-16">
      <div className="container w-11/12 mx-auto">
        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-12 text-white">
          Our Services
        </h2>

        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent>
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 md:basis-1/3 lg:basis-1/5"
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Card className="h-48 w-full border-none shadow-md">
                        <CardContent className="p-0 h-full">
                          <Skeleton className="w-full h-32" />
                          <div className="py-4 text-center">
                            <Skeleton className="w-3/4 h-4 mx-auto rounded" />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))
              : services.map((service, index) => (
                  <CarouselItem
                    key={service.id}
                    className="basis-1/2 md:basis-1/3 lg:basis-1/5"
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Link href={`/service/${service.id}`} className="w-full">
                        <Card className="h-48 p-0 rounded-2xl w-full border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer flex flex-col  justify-start">
                          <CardContent className="p-0   h-full">
                            <div className="relative h-32 w-full">
                              <Image
                                src={service.image || "/placeholder.svg"}
                                alt={service.serviceType}
                                fill
                                className="object-cover rounded-t-2xl"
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
                    </div>
                  </CarouselItem>
                ))}
          </CarouselContent>

          {/* Arrows */}
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}

export default Service
