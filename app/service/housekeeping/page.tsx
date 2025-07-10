'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  {
    title: 'Room Attendants',
    desc: 'Detail-oriented and professional.',
    image: 'https://via.placeholder.com/300x200?text=Room+Attendants',
  },
  {
    title: 'Housekeepers',
    desc: 'Experienced in hygiene and sanitation.',
    image: 'https://via.placeholder.com/300x200?text=Housekeepers',
  },
  {
    title: 'Laundry Staff',
    desc: 'Skilled in fabric care and management.',
    image: 'https://via.placeholder.com/300x200?text=Laundry+Staff',
  },
  {
    title: 'Janitorial Staff',
    desc: 'Trained in industrial cleaning.',
    image: 'https://via.placeholder.com/300x200?text=Janitorial+Staff',
  },
  {
    title: 'Supervisors',
    desc: 'Efficient and organized team leaders.',
    image: 'https://via.placeholder.com/300x200?text=Supervisors',
  },
  {
    title: 'Public Area Cleaners',
    desc: 'Trained for large area upkeep.',
    image: 'https://via.placeholder.com/300x200?text=Public+Cleaners',
  },
]

const benefits = [
  { title: 'Trained Workforce', desc: 'Professionals who uphold hospitality standards.' },
  { title: 'Flexible Deployment', desc: 'Available for hotels, hospitals, and more.' },
  { title: 'Adaptable Staff', desc: 'Quickly adjust to different cultural settings.' },
  { title: 'Complete Onboarding', desc: 'Support with training, relocation, and compliance.' },
]

export default function HousekeepingRecruitmentPage() {
  return (
    <div className="min-h-screen w-full bg-white">
      {/* Hero */}
      <div className="relative h-64 md:h-96">
        <img src="/service-banner.jpg" alt="Housekeeping Banner" className="object-cover w-full h-full" />
      </div>

      {/* Intro */}
      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
            Hire Skilled Indian Housekeeping Staff Across the Asia Pacific
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            Sadiksha Overseas connects you with trustworthy and detail-focused housekeeping professionals. We supply top-tier staff who help maintain hygiene, comfort, and a positive guest experience across hospitality, healthcare, and residential sectors.
          </p>
        </div>
        <div className="flex justify-center">
          <Image src="/about-2.jpg" alt="Housekeeping Staff" width={400} height={300} className="rounded-md object-cover" />
        </div>
      </section>

      {/* Specializations */}
      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold">Our Specializations: Housekeeping Roles We Provide</h2>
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

      {/* Why Choose Us */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-11/12 mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-700 border-blue-300 mb-4">
              Why Choose Sadiksha Overseas for Housekeeping Staffing?
            </h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Screened and trained hospitality professionals</li>
              <li>Fast deployment for hotels, hospitals, and offices</li>
              <li>Language & etiquette-ready staff</li>
              <li>Visa and compliance handled by our experts</li>
              <li>Trusted by clients across Asia-Pacific</li>
            </ul>
          </div>
          <img src="https://via.placeholder.com/500x300?text=Why+Choose+Us" alt="Housekeeping team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits of Hiring Indian Housekeeping Staff</h2>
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
