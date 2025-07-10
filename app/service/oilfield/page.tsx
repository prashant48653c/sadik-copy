'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  { title: 'Rig Operators', desc: 'Expertise in drilling machinery.', image: 'https://via.placeholder.com/300x200?text=Rig+Operators' },
  { title: 'Safety Officers', desc: 'Enforce operational safety standards.', image: 'https://via.placeholder.com/300x200?text=Safety+Officers' },
  { title: 'Welders', desc: 'Qualified in oil rig welding.', image: 'https://via.placeholder.com/300x200?text=Welders' },
  { title: 'Mechanical Technicians', desc: 'Maintenance of heavy equipment.', image: 'https://via.placeholder.com/300x200?text=Technicians' },
  { title: 'Pipeline Workers', desc: 'Trained in pipeline installation.', image: 'https://via.placeholder.com/300x200?text=Pipeline+Workers' },
  { title: 'Supervisors', desc: 'Ensure team coordination & compliance.', image: 'https://via.placeholder.com/300x200?text=Supervisors' },
]

const benefits = [
  { title: 'Field-Proven Talent', desc: 'Tested and trade-certified oil & gas professionals.' },
  { title: 'Rapid Mobilization', desc: 'Quick turnaround for urgent deployments.' },
  { title: 'HSE Trained', desc: 'Safety-focused and hazard-prepared staff.' },
  { title: 'Full Recruitment Cycle', desc: 'Sourcing, testing, visas, and relocation handled.' },
]

export default function OilFieldRecruitmentPage() {
  return (
    <div className="min-h-screen w-full bg-white">
      <div className="relative h-64 md:h-96">
        <img src="/service-banner.jpg" alt="Oil Field Banner" className="object-cover w-full h-full" />
      </div>

      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
            Hire Skilled Indian Oil & Gas Workers Across Asia Pacific
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            Sadiksha Overseas provides qualified, safety-trained professionals for oil & gas exploration, rig operation, and support services. Our candidates are ready to perform in harsh environments and follow strict HSE protocols.
          </p>
        </div>
        <div className="flex justify-center">
          <Image src="/about-2.jpg" alt="Oil Field Workers" width={400} height={300} className="rounded-md object-cover" />
        </div>
      </section>

      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold">Our Specializations: Oil Field Roles We Provide</h2>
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
              Why Choose Sadiksha Overseas for Oil Field Staffing?
            </h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Certified and experienced oil & gas personnel</li>
              <li>Trained in health, safety, and emergency response</li>
              <li>Available for offshore and onshore assignments</li>
              <li>Complete documentation and visa services</li>
              <li>Trusted by global EPC contractors</li>
            </ul>
          </div>
          <img src="https://via.placeholder.com/500x300?text=Why+Choose+Us" alt="Oilfield team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits of Hiring Indian Oil Field Workers</h2>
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
