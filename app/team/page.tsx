"use client"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FaLinkedin } from "react-icons/fa"
import { IoIosMail } from "react-icons/io"
import { useState, useEffect } from "react"
import { getTeam, TeamMember } from "@/service/team.service"
import toast from "react-hot-toast"
import { Skeleton } from "@/components/ui/skeleton"

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTeam() {
      try {
        const responce = await getTeam()
        if (responce) {
          setTeam(responce)
        }
      } catch (error) {
        toast("No team available at the moment!")
      } finally {
        setLoading(false)
      }
    }
    fetchTeam()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="/team.png"
          alt="Team network connections"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/20" />
      </div>

      <div className="w-full flex flex-col items-center">
        <div className="container mx-auto px-4 py-12 w-11/12 -mt-8 relative z-10">
          <div className="mb-8">
            <Badge
              variant="outline"
              className="bg-blue-50 text-blue-700 border-blue-200 mb-4"
            >
              Our Team
            </Badge>
          </div>

          <div className="grid gap-6 w-10/12">
            {loading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index} className="bg-white shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 rounded-full overflow-hidden relative">
                            <Skeleton className="w-full h-full rounded-full" />
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gray-200 rounded-full border-2 border-white" />
                          </div>
                        </div>
                        <div className="flex-1 space-y-3">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                          <Skeleton className="h-4 w-5/6" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              : team.map((member) => (
                  <Card
                    key={member.id}
                    className="bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="relative w-16 h-16">
                            <Image
                              src={member.profileImg || "/placeholder.svg"}
                              alt={member.name}
                              width={64}
                              height={64}
                              className="rounded-full object-cover w-16 h-16"
                            />
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex flex-wrap items-center gap-1">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {member.name},{" "}
                                <span className="text-xs font-medium text-gray-700">
                                  {member.role} - {member.address}
                                </span>
                              </h3>
                              <a
                                href={member.linkedin}
                                className="hover:text-blue-600 transition-colors"
                                aria-label={`${member.name}'s LinkedIn`}
                              >
                                <FaLinkedin className="w-6 h-6 text-blue-600" />
                              </a>
                              <a
                                href={`mailto:${member.email}`}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label={`Email ${member.name}`}
                              >
                                <IoIosMail className="w-8 h-8 text-blue-600" />
                              </a>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {member.title}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
          </div>
        </div>
      </div>
    </div>
  )
}
