'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from "@/components/service-footer"
const workers = [
  {
    title: 'Masons & Bricklayers',
    desc: 'Experienced and certified professionals skilled in brickwork and stone masonry.',
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Steel Fixers',
    desc: 'Skilled workers specialized in positioning and securing steel reinforcement.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Scaffolders',
    desc: 'Certified professionals ensuring safe and secure scaffolding structures.',
    image: 'https://imgs.search.brave.com/A6YzhakbXJfR4tDAtm6TeqD4ZH4TMs-ZKxX3hKrU9-k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIw/MTQyNjY2NS9waG90/by9jb25zdHJ1Y3Rp/b24td29ya2Vycy1p/bi1qYWlwdXIuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVdS/Vk1JUUw5elQxakRx/S0tXWmFiSVhGUzBk/YjI5d1hMQVgxOFFn/b29kcEU9',
  },
  {
    title: 'Electricians',
    desc: 'Licensed electricians for all installation and maintenance needs.',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Welders & Fabricators',
    desc: 'Expert metal workers with precision welding skills.',
    image: 'https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'General Laborers',
    desc: 'Hardworking and reliable workforce for all construction needs.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
]


const benefits = [
  { title: 'Industry Expertise', desc: 'Professionally trained and experienced candidates.' },
  { title: 'Cost-Effective', desc: 'Efficient recruitment without compromising quality.' },
  { title: 'Cultural Compatibility', desc: 'Workers who easily adapt to diverse environments.' },
  { title: 'Comprehensive Support', desc: 'End-to-end onboarding, documentation, and visa help.' },
]

export default function ConstructionRecruitmentPage() {
  
  return (
    <div className="min-h-screen w-full bg-white">
      {/* Hero */}
      <div className="relative h-64 md:h-96">
        <img src="/hero_img.jpg" alt="Construction Banner" className="object-cover w-full h-full" />
      </div>

      {/* Intro */}
      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
            Hire Expert Indian Construction Workers in the Asia Pacific Region
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            At Sadiksha Overseas, we specialize in recruiting top-tier construction professionals who bring a wealth
            of experience, skill, and dedication to your operations. Our commitment ensures you get workers who meet
            the rigorous demands of your industry across the Asia Pacific.
          </p>
        </div>
        <div className="flex justify-center">
          <img src="https://imgs.search.brave.com/RTyVyTXrm9on3744hlNGSKQ3bj5y3D4zDdeZQE37KkE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ0/MDQwNDQ5OC9waG90/by9jb25zdHJ1Y3Rp/b24td29ya2Vycy1p/bnN0YWxsaW5nLXBh/bmVscy13aGlsZS1i/dWlsZGluZy1hLW1h/bnVmYWN0dXJlZC1o/b3VzZS5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9LVByOWdW/OF9Xam9QazdRbW40/UWFkUFVJeU95OWc3/bm5JUGpFVUJON2ZB/WT0" alt="Construction Workers" width={400} height={300} className="rounded-md object-cover" />
        </div>
      </section>

      {/* Specializations */}
      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold">Our Specializations: Construction Roles We Provide</h2>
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
              Why Choose Sadiksha Overseas for Construction Staffing?
            </h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Verified & experienced construction professionals</li>
              <li>Project-based or long-term deployments</li>
              <li>Trade-tested and medically cleared candidates</li>
              <li>Visa & compliance assistance</li>
              <li>Trusted by contractors across Asia-Pacific</li>
            </ul>
          </div>
          <img src="https://imgs.search.brave.com/A6YzhakbXJfR4tDAtm6TeqD4ZH4TMs-ZKxX3hKrU9-k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIw/MTQyNjY2NS9waG90/by9jb25zdHJ1Y3Rp/b24td29ya2Vycy1p/bi1qYWlwdXIuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVdS/Vk1JUUw5elQxakRx/S0tXWmFiSVhGUzBk/YjI5d1hMQVgxOFFn/b29kcEU9" alt="Construction team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits of Hiring Indian Construction Workers</h2>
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
      <ServiceFooter/>
    </div>
  )
}
