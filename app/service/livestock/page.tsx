'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  { 
    title: 'Farm Hands', 
    desc: 'Experienced in daily animal care and farm maintenance operations.', 
    image: '/livestock.jpg' 
  },
  { 
    title: 'Veterinary Assistants', 
    desc: 'Certified professionals providing animal health support and care.', 
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Feed Managers', 
    desc: 'Specialists in livestock nutrition and feed supply management.', 
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Cleaners', 
    desc: 'Trained in maintaining hygienic barns and livestock shelters.', 
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Milking Staff', 
    desc: 'Certified in both machine and manual milking procedures.', 
    image: 'https://imgs.search.brave.com/MYht-i0Qpc4OyebukHTenMq9_D-XcGfRMPoAZeTz0vY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTE3/NzQ5ODA1NS9waG90/by9zZW5pb3ItbWVu/LW1pbGtpbmctY293/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1GRGFiNTd5Zm5f/XzZGU0pxMkF0U2I1/N3BkUzQ1QVY4bFc5/SHpxNGJSLWV3PQ' 
  },
  { 
    title: 'Breeding Experts', 
    desc: 'Specialized in livestock genetics and reproduction management.', 
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  }
]

const benefits = [
  { title: 'Agricultural Experts', desc: 'Staff experienced in livestock management.' },
  { title: 'Cost Efficient', desc: 'Save with skilled yet affordable workforce.' },
  { title: 'Long-Term Staffing', desc: 'Ideal for farms, dairies, and agri-businesses.' },
  { title: 'Full Support', desc: 'From visa processing to farm-ready arrival.' },
]

export default function LivestockRecruitmentPage() {
  return (
    <div className="min-h-screen w-full bg-white">
      <div className="relative h-64 md:h-96">
        <img src="https://imgs.search.brave.com/NCf2lTRMGWXl95xbkaV0yLLo8soYEyYDD4YOU8-mNiw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTA4/MzEzMTU3L3Bob3Rv/L2luZGlhLWZhcm1p/bmcuanBnP2I9MSZz/PTYxMng2MTImdz0w/Jms9MjAmYz1RdnRP/YllaeFpwWVVLQ3ZP/X0JGNzdSZHFrTXBa/X1h3eWhMQWZMdlA1/d013PQ" alt="Livestock Banner" className="object-cover w-full h-full" />
      </div>

      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
            Hire Reliable Indian Livestock Workers in Asia-Pacific
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            Sadiksha Overseas provides dedicated livestock and farm staff, trained in animal handling, breeding, and hygiene. Perfect for dairies, poultry farms, and agri-enterprises seeking skilled manpower.
          </p>
        </div>
        <div className="flex justify-center">
          <Image src="/livestock.jpg" alt="Livestock Staff" width={400} height={300} className="rounded-md object-cover" />
        </div>
      </section>

      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold">Our Specializations: Livestock Roles We Provide</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6 w-11/12 mx-auto px-6">
          {workers.map((worker, idx) => (
            <Card key={idx} className="bg-white w-60 p-2 text-gray-900 rounded-md overflow-hidden shadow-md">
              <CardContent className="p-0">
                <img src={worker.image} alt={worker.title} className="w-full h-48 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg mb-1">{worker.title}</h3>
                  <p className="text-sm text-gray-600">{worker.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-11/12 mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-700 border-blue-300 mb-4">
              Why Choose Sadiksha Overseas for Livestock Staffing?
            </h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Veterinary-aware and farm-ready candidates</li>
              <li>Available for long-term and seasonal work</li>
              <li>Knowledgeable in feeding, cleaning, and breeding</li>
              <li>We handle all compliance and documentation</li>
              <li>Preferred partner for agri and dairy employers</li>
            </ul>
          </div>
          <img src="https://imgs.search.brave.com/W85bqXZI5HvGcdC913kqBXZ6HTaWZBKXXDw7Moza0F4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9pbmRpYW4tZmFy/bWVyLWNvdHRvbi1m/aWVsZF81NDM5MS0y/MjA2LmpwZz9zZW10/PWFpc19oeWJyaWQm/dz03NDA" alt="Livestock team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits of Hiring Indian Livestock Staff</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white text-gray-900 rounded-md p-4 shadow-sm">
              <h3 className="font-bold text-lg">{b.title}</h3>
              <p className="text-sm mt-2">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <ServiceFooter />
    </div>
  )
}
