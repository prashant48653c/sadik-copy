import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

import Navbar from "@/components/ui/Navbar"
export default function TeamPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Akbar Rajan",
      title: "Chairman",
      location: "India",
      description: "Hi I am head of this company. I will provide all the details.",
      image: "/team-profile.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "akbar@company.com",
      },
    },
    {
      id: 2,
      name: "Sarah Chen",
      title: "CEO",
      location: "Singapore",
      description:
        "Leading our global operations with over 15 years of experience in technology and business development.",
      image: "/team-profile.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@company.com",
      },
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      title: "CTO",
      location: "USA",
      description: "Driving innovation and technical excellence across all our products and engineering teams.",
      image: "/team-profile.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "michael@company.com",
      },
    },
    {
      id: 4,
      name: "Emma Thompson",
      title: "Head of Design",
      location: "UK",
      description: "Creating beautiful and intuitive user experiences that delight our customers worldwide.",
      image: "/team-profile.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "emma@company.com",
      },
    },
  ]

  return (
    <div className="min-h-screen  bg-gray-50">
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image src="/team.png" alt="Team network connections" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/20" />
      </div>
     <div className="w-full flex flex-col items-center ">

      {/* Team Section */}
      <div className="container mx-auto px-4 py-12 w-11/12 -mt-8 relative z-10">
        <div className="mb-8">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
            Our Team
          </Badge>
        </div>

        <div className="grid gap-6 w-10/12">
          {teamMembers.map((member) => (
            <Card key={member.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={80}
                        height={80}
                        className="rounded-full object-cover"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex justify-center items-center ">
                        <h3 className="text-lg font-semibold p-1 text-gray-900">{member.name}, <span className="text-xs font-medium  text-gray-700">{member.title} - {member.location}</span> </h3>
                          <a
                          href={member.social.linkedin}
                          className="p-1 hover:text-blue-600 transition-colors"
                          aria-label={`${member.name}'s LinkedIn`}
                        >
                          <FaLinkedin color="#0077B5" className="w-5 h-5  " />
                        </a>
                       
                        <a
                          href={`mailto:${member.social.email}`}
                          className="p-1 text-gray-400  hover:text-gray-600 transition-colors"
                          aria-label={`Email ${member.name}`}
                        >
                          <IoIosMail color="#0077B5" className="w-7 h-7" />
                        </a>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 leading-relaxed">{member.description}</p>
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
