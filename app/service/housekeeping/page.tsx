'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  {
    title: 'Room Attendants',
    desc: 'Detail-oriented professionals trained in luxury hotel standards.',
    image: 'https://imgs.search.brave.com/cB6xL6P-uYyW5C2n_McU632YgOPNJXbYTXE1BxWLz9k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9pbmRp/YW4tY2xlYW5pbmct/c2VydmljZS13b3Jr/ZXItd2FzaGVzLXdp/bmRvd3Mtb2ZmaWNl/LWJ1aWxkaW5nLWlu/ZGlhbi1jbGVhbmlu/Zy1zZXJ2aWNlLXdv/cmtlci13YXNoZXMt/d2luZG93cy0zMzU3/MTA1NzguanBn',
  },
  {
    title: 'Housekeepers',
    desc: 'Certified in hygiene protocols and sanitation best practices.',
    image: 'https://images.unsplash.com/photo-1601933470096-0e34634ffcde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Laundry Staff',
    desc: 'Specialists in fabric care and textile management systems.',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Janitorial Staff',
    desc: 'Trained in commercial-grade cleaning equipment and chemicals.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Supervisors',
    desc: 'Certified hospitality managers with quality control expertise.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Public Area Cleaners',
    desc: 'Specialized in high-traffic area maintenance and sanitation.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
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
        <img src="https://imgs.search.brave.com/XAbg4ksRi4wS__IMLmKCdrGTeuGCev13JmAAEo-RhEw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTEy/Njg1NTQ0L3Bob3Rv/L2luZGlhbi1ob3Vz/ZXdpZmUtY2xlYW5p/bmctdGhlLWtpdGNo/ZW4uanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPVdmMHBMTTVj/ZXNqYjNCVkM2eW1i/eTRJeGlrdkN6NlNk/ellVUUt1V2gyTEE9" alt="Housekeeping Banner" className="object-cover w-full h-full" />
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
          <img src="https://imgs.search.brave.com/cB6xL6P-uYyW5C2n_McU632YgOPNJXbYTXE1BxWLz9k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9pbmRp/YW4tY2xlYW5pbmct/c2VydmljZS13b3Jr/ZXItd2FzaGVzLXdp/bmRvd3Mtb2ZmaWNl/LWJ1aWxkaW5nLWlu/ZGlhbi1jbGVhbmlu/Zy1zZXJ2aWNlLXdv/cmtlci13YXNoZXMt/d2luZG93cy0zMzU3/MTA1NzguanBn" alt="Housekeeping Staff" width={400} height={300} className="rounded-md object-cover" />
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
          <img src="https://imgs.search.brave.com/DLk7YhnqjmoP5z4RKhUOFJFZf1-XbuSNOhD2O75HKEk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9leGhh/dXN0ZWQtaW5kaWFu/LXdvbWVuLXRpcmVk/LW1lbi1nbG92ZXMt/c2l0dGluZy1zb2Zh/LWZlZWxpbmctdmVy/eS10aXJlZG5lc3Mt/Y2xlYW5pbmctaG9t/ZS13b21hbi1tYW4t/MTYyMzM3NDQwLmpw/Zw" alt="Housekeeping team" width={500} height={300} className="rounded-md" />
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
