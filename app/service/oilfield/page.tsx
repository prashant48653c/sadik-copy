'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"

const workers = [
  { 
    title: 'Rig Operators', 
    desc: 'Certified professionals with expertise in drilling machinery operations and maintenance.', 
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Safety Officers', 
    desc: 'OSHA-certified professionals enforcing strict operational safety standards.', 
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Welders', 
    desc: 'ASME-certified welders specialized in oil rig and pipeline welding.', 
    image: 'https://imgs.search.brave.com/uI0RSF6cTKy49uCg3-Omp71WY_r0jZkl1X1I3v-m_Gk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzExLzEzLzM5LzA2/LzM2MF9GXzExMTMz/OTA2NTZfb1lDTmVu/eUw0a0RPbjVQZWVO/bXB0YWZYQVZTQ1BJ/cDUuanBn' 
  },
  { 
    title: 'Mechanical Technicians', 
    desc: 'Skilled in maintenance and repair of heavy oilfield equipment.', 
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  },
  { 
    title: 'Pipeline Workers', 
    desc: 'Trained in pipeline installation, inspection, and maintenance procedures.', 
    image: 'https://imgs.search.brave.com/bQqyrANf0lZtM0WC4YCs8bjTVmv_wSuPn_gTB102-KM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTYz/OTAyMzAvcGhvdG8v/Y29hbC13b3JrZXJz/LXdpdGgtY29udmV5/b3ItYmVsdC5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9OWlw/ZWRobmo1bFpjQm80/anNjQkxYa3RSNkY4/emNULWJFcVV4b2RM/VWNxST0' 
  },
  { 
    title: 'Supervisors', 
    desc: 'Experienced leaders ensuring team coordination and regulatory compliance.', 
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' 
  }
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
        <img src="https://imgs.search.brave.com/baLfQ0MrhMgVuMaJYHaWKGtjFluZ8l62b91i1jQyQ8w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9vaWwt/cHVtcC1qYWNrLXdv/cmstb2lsZmllbGQt/cGV0cm9sZXVtLWV4/dHJhY3Rpb24tZHJp/bGwtMjQ3OTYxMzEz/LmpwZw" alt="Oil Field Banner" className="object-cover w-full h-full" />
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
          <Image src="/oilfield.jpg" alt="Oil Field Workers" width={400} height={300} className="rounded-md object-cover" />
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
          <img src="https://imgs.search.brave.com/WqxbyMQGX_TogGyfnMn62kovrcnbkTqhQNGBwdbwHPQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bHR0cy5jb20vc2l0/ZXMvZGVmYXVsdC9m/aWxlcy8yMDI0LTEw/L09pbCUyMCYlMjBH/YXMlMjAtJTIwUHJv/ZHVjdCUyMEVuZ2lu/ZWVyaW5nJTIwU2Vy/dmljZXMuanBn" alt="Oilfield team" width={500} height={300} className="rounded-md" />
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
