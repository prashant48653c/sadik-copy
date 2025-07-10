'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  { title: 'Chefs', desc: 'Skilled in international cuisines.', image: 'https://via.placeholder.com/300x200?text=Chefs' },
  { title: 'Waiters', desc: 'Trained in fine and casual dining.', image: 'https://via.placeholder.com/300x200?text=Waiters' },
  { title: 'Bartenders', desc: 'Experienced in mixology and service.', image: 'https://via.placeholder.com/300x200?text=Bartenders' },
  { title: 'Kitchen Helpers', desc: 'Efficient and fast-paced support.', image: 'https://via.placeholder.com/300x200?text=Kitchen+Helpers' },
  { title: 'Restaurant Supervisors', desc: 'Managing staff and service flow.', image: 'https://via.placeholder.com/300x200?text=Supervisors' },
  { title: 'Dishwashers', desc: 'Maintaining hygiene and speed.', image: 'https://via.placeholder.com/300x200?text=Dishwashers' },
]

const benefits = [
  { title: 'Culinary Skillset', desc: 'Professionals trained in diverse cuisines.' },
  { title: 'Hospitality-Focused', desc: 'Staff with guest service mindset.' },
  { title: 'Flexible Scheduling', desc: 'Support for seasonal & peak periods.' },
  { title: 'Turnkey Staffing', desc: 'Complete onboarding & relocation support.' },
]

export default function FnbRecruitmentPage() {
  return (
    <div className="min-h-screen w-full bg-white">
      <div className="relative h-64 md:h-96">
        <img src="/service-banner.jpg" alt="F&B Banner" className="object-cover w-full h-full" />
      </div>

      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
            Hire Professional Indian Food & Beverage Staff Across Asia Pacific
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            Sadiksha Overseas connects top-tier F&B professionals to restaurants, hotels, and catering services. From chefs to waiters, our recruits bring professionalism and culinary talent to every role.
          </p>
        </div>
        <div className="flex justify-center">
          <Image src="/about-2.jpg" alt="F&B Staff" width={400} height={300} className="rounded-md object-cover" />
        </div>
      </section>

      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold">Our Specializations: F&B Roles We Provide</h2>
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
              Why Choose Sadiksha Overseas for F&B Staffing?
            </h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Expert staff for front and back of house roles</li>
              <li>Available for long-term and event-based needs</li>
              <li>Well-versed in hygiene and guest protocol</li>
              <li>We manage visas, compliance, and onboarding</li>
              <li>Trusted by hospitality clients worldwide</li>
            </ul>
          </div>
          <img src="https://via.placeholder.com/500x300?text=Why+Choose+Us" alt="F&B team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits of Hiring Indian F&B Professionals</h2>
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
