'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  { title: 'Farm Hands', desc: 'Experienced with animal care.', image: 'https://via.placeholder.com/300x200?text=Farm+Hands' },
  { title: 'Veterinary Assistants', desc: 'Support with animal health.', image: 'https://via.placeholder.com/300x200?text=Vet+Assistants' },
  { title: 'Feed Managers', desc: 'Ensure timely nutrition supply.', image: 'https://via.placeholder.com/300x200?text=Feed+Managers' },
  { title: 'Cleaners', desc: 'Maintain hygienic barns and sheds.', image: 'https://via.placeholder.com/300x200?text=Cleaners' },
  { title: 'Milking Staff', desc: 'Trained in machine/manual milking.', image: 'https://via.placeholder.com/300x200?text=Milking+Staff' },
  { title: 'Breeding Experts', desc: 'Specialized in livestock genetics.', image: 'https://via.placeholder.com/300x200?text=Breeding+Experts' },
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
        <img src="/service-banner.jpg" alt="Livestock Banner" className="object-cover w-full h-full" />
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
          <Image src="/about-2.jpg" alt="Livestock Staff" width={400} height={300} className="rounded-md object-cover" />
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
          <img src="https://via.placeholder.com/500x300?text=Why+Choose+Us" alt="Livestock team" width={500} height={300} className="rounded-md" />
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
