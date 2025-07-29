"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { fetchCarousel } from "@/service/banner.service"
import { getStats, type StatsData } from "@/service/stats.service"
import {
  Carousel,
  CarouselContent,
  CarouselItem as CarouselComponent,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { CarouselApi } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

interface CarouselItem {
  id: number
  image: string
}

const Counter = ({ target, duration = 2000 }: any) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = typeof target === "string" ? Number.parseInt(target.replace(/[,+]/g, "")) : target
    const stepTime = Math.max(Math.floor(duration / end), 20)

    const counter = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime))
      if (start >= end) {
        setCount(end)
        clearInterval(counter)
      } else {
        setCount(start)
      }
    }, stepTime)

    return () => clearInterval(counter)
  }, [target, duration])

  const formatNumber = (num: any) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  return <span>{formatNumber(count)}</span>
}

const Hero = () => {
  const [carousel, setCarousel] = useState<CarouselItem[]>([])
  const [stats, setStats] = useState<StatsData>()
  const [loading, setLoading] = useState(true)
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  async function getCarousel() {
    try {
      const response = await fetchCarousel()
      if (response && Array.isArray(response)) {
        setCarousel(response)
      }
    } catch (error) {
      console.error("Error fetching carousel:", error)
    }
  }

  async function fetchStats() {
    try {
      const response = await getStats()
      if (response) {
        setStats(response)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (typeof window === "undefined") return
    getCarousel()
    fetchStats()
  }, [])

  useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  if (loading) {
    return (
      <section className="relative">
        <div className="h-[h-[76vh]] relative bg-gray-200 animate-pulse">
          <div className="w-full h-full bg-gray-300"></div>
        </div>
        <div className="light-blue-bg w-full flex items-center justify-center py-8">
          <div className="w-10/12">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="border-r border-[#24C0DD] pr-4">
                  <div className="h-8 bg-gray-300 animate-pulse mb-2"></div>
                  <div className="h-4 bg-gray-300 animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative">
      <div className="h-[76vh] relative">
        {carousel.length > 0 ? (
          <Carousel
            setApi={setApi}
            className="w-full h-full"
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="h-[76vh]">
              {carousel.map((item, index) => (
                <CarouselComponent key={item.id} className="h-full">
                  <div className="h-full relative">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={`Sadiksha Overseas Banner ${index + 1}`}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </CarouselComponent>
              ))}
            </CarouselContent>

            {carousel.length > 1 && (
              <>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 hover:bg-white/30" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 hover:bg-white/30" />

                {/* Custom indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {carousel.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => api?.scrollTo(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        index === current ? "bg-white" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </Carousel>
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <p className="text-gray-500">No banner image available</p>
          </div>
        )}
      </div>

      <div className="light-blue-bg w-full flex items-center justify-center py-8">
        <div className="w-10/12">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter  target={stats?.years || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Years</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter target={stats?.placements || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Placements</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter target={stats?.services || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Services</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter target={stats?.countriesServed || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Countries Served</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter target={stats?.team || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Team</p>
            </div>
            <div>
              <h3 className="text-xl sm:text-3xl font-bold text-blue-900">
                <Counter target={stats?.database || 0} />+
              </h3>
              <p className="text-blue-900 font-medium">Database</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
