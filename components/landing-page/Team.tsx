'use client'
import React, { useEffect, useState } from 'react'
import { Card, CardContent } from '../ui/card'
import { Skeleton } from '../ui/skeleton'
import { getTeam, TeamMember } from '@/service/team.service'
import toast from 'react-hot-toast'
import Image from 'next/image'

const Team = () => {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTeam() {
      try {
        const response = await getTeam()
        if (response) {
          setTeam(response)
        }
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
          {loading
            ? Array.from({ length: 10 }).map((_, index) => (
                <Card key={index} className="p-6 flex flex-col items-center shadow-md rounded-2xl">
                  <Skeleton className="w-32 h-32 rounded-full mb-6" />
                  <Skeleton className="w-24 h-5" />
                </Card>
              ))
            : team.map((partner, index) => (
                <Card
                  key={index}
                  className="p-6 flex flex-col items-center text-center shadow-md rounded-2xl bg-white hover:shadow-lg transition"
                >
                  <Image
                    src={partner.profileImg}
                    alt={partner.name || `Partner ${index}`}
                    width={128}
                    height={128}
                    className="rounded-full object-cover w-32 h-32 mb-4"
                  />
                  <p className="text-lg font-semibold text-gray-900">{partner.name}</p>
                </Card>
              ))}
        </div>
      </div>
    </section>
  )
}

export default Team
