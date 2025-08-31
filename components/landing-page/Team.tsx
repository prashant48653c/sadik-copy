'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent } from '../ui/card'
import { Skeleton } from '../ui/skeleton'
import { getTeam, TeamMember } from '@/service/team.service'
import toast from 'react-hot-toast'
import Image from 'next/image'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel'

const Team = () => {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTeam() {
      try {
        const response = await getTeam()
        if (response) setTeam(response)
      } catch (error) {
        toast.error('No team available at the moment!')
      } finally {
        setLoading(false)
      }
    }
    fetchTeam()
  }, [])

  return (
    <section className="py-20 w-full flex flex-col items-center justify-center bg-gray-50">
      <div className="container w-11/12 mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold text-center mb-16">
          <span className="text-blue-800">Our Team</span>
        </h2>

        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 sm:basis-1/4"
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Card className="border border-gray-200 h-64 flex flex-col items-center justify-center">
                        <CardContent className="p-4 w-full h-full flex flex-col items-center justify-center">
                          <Skeleton className="w-32 h-32 rounded-full mb-4" />
                          <Skeleton className="w-24 h-5" />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))
              : team.map((member, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 sm:basis-1/4"
                  >
                    <div className="p-2 h-full flex items-center justify-center">
                      <Card className="p-4 flex flex-col items-center text-center shadow-md rounded-2xl bg-white hover:shadow-lg transition w-60 h-64">
                        <CardContent className="flex flex-col items-center">
                          <Image
                            src={member.profileImg}
                            alt={member.name || `Team Member ${index}`}
                            width={128}
                            height={128}
                            className="rounded-full object-cover w-32 h-32 mb-4"
                          />
                          <p className="text-lg font-semibold text-gray-900">
                            {member.name}
                          </p>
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

export default Team
