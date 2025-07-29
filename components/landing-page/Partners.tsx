"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Partner, fetchPartners } from "@/service/partner.service"
import toast from "react-hot-toast"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

const Partners = () => {
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getPartners() {
      try {
        const response = await fetchPartners()
        if (response) {
          setPartners(response)
        }
      } catch (error) {
        toast("No partners available at the moment!")
      } finally {
        setLoading(false)
      }
    }

    getPartners()
  }, [])

  return (
    <section className="py-16 w-full flex flex-col items-center justify-center bg-gray-50">
      <div className="container w-11/12 mx-auto">
        <h2 className="text-2xl  sm:text-4xl font-bold text-center mb-12">
           <span className="text-blue-800"> Our Clients</span>
        </h2>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 md:basis-1/4 lg:basis-1/6"
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Card className="border border-gray-200 h-24 flex items-center justify-center">
                        <CardContent className="p-4 flex items-center justify-center w-full h-full">
                          <Skeleton className="w-full h-full rounded-md" />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))
              : partners.map((partner, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 md:basis-1/4 lg:basis-1/6   "
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Card className="border border-gray-200 m-0 p-0 w-48 h-26 flex items-center justify-center">
                        <CardContent className="p-0 m-0   w-full h-full">
                          <Image
                            src={partner.image}
                            alt={`Partner ${index}`}
                            width={100}
                            height={100}
                            className=" w-full h-full"
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}

export default Partners
