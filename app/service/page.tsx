'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import ServiceFooter from '@/components/service-footer'
const chefs = [
  {
    title: 'Executive Chefs',
    desc: 'Leading your culinary team with expertise.',
    image: 'https://virainternational.com/images/asia-chef-img-1.jpg',
  },
  {
    title: 'Sous Chefs/Chef De Partie',
    desc: 'Supporting operations with skill and precision.',
    image: 'https://virainternational.com/images/asia-chef-img-2.jpg',
  },
  {
    title: 'Commis Chefs',
    desc: 'Skilled in various cuisines and culinary techniques.',
    image: 'https://virainternational.com/images/asia-chef-img-3.jpg',
  },
  {
    title: 'Specialty Chefs',
    desc: 'Tandoor, Sushi, Pastry, Bakery, Thai, Continental, Western and more.',
    image: 'https://virainternational.com/images/asia-chef-img-4.jpg',
  },
  {
    title: 'Bulk & Industrial Catering Chefs',
    desc: 'Handling large-scale food production for events and institutions.',
    image: 'https://virainternational.com/images/asia-chef-img-5.jpg',
  },
  {
    title: 'Diet Care & Nutrition Chefs',
    desc: 'Focused on health-conscious meal preparations.',
    image: 'https://virainternational.com/images/asia-chef-img-6.jpg',
  },
]



const benefits = [
  { title: 'Culinary Expertise', desc: 'Professionally trained chefs with global standards.' },
  { title: 'Cost-Effective', desc: 'Affordable hiring with no compromise on skill.' },
  { title: 'Cultural Compatibility', desc: 'Chefs who easily adapt to regional preferences.' },
  { title: 'Comprehensive Support', desc: 'From screening to deployment & beyond.' },
]

export default function ChefRecruitmentPage() {
   
  return (
    <div className="min-h-screen w-full bg-white">

      <div className="relative h-64 md:h-96">
        <img src="https://imgs.search.brave.com/baLfQ0MrhMgVuMaJYHaWKGtjFluZ8l62b91i1jQyQ8w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9vaWwt/cHVtcC1qYWNrLXdv/cmstb2lsZmllbGQt/cGV0cm9sZXVtLWV4/dHJhY3Rpb24tZHJp/bGwtMjQ3OTYxMzEz/LmpwZw" alt="Chefs Banner" className="object-cover"  />

      </div>
      
       <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center  ">
  <div>
    <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4">
      Hire Expert Indian Chefs in the Asia Pacific Region
    </h2>
    <p className="text-gray-700 text-lg text-justify">
      At Vira International, we specialize in recruiting top-tier Indian chefs who bring a wealth of experience,
      creativity and dedication to your kitchens. With over 30 years of expertise in hospitality staffing, we are
      committed to connecting you with chefs who can enhance the dining experience and meet the high standards of
      the Asia Pacific's dynamic hospitality industry.
    </p>
  </div>
  <div className="flex justify-center">
    <Image
      src="/oilfield.jpg" // ⬅️ Make sure this matches the uploaded image path
      alt="Indian Chef"
      width={400}
      height={300}
      className="rounded-md object-cover"
    />
  </div>
         </section>


    <section className="dark-blue-bg w-full  py-12">
  <div className="text-center text-white mb-10">
    <h2 className="text-2xl font-semibold">Our Specializations: Types Of Chefs We Provide</h2>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6 w-11/12  mx-auto px-6">
    {chefs.map((chef, idx) => (
      <Card key={idx} className="bg-white w-60 p-2  text-gray-900 rounded-md overflow-hidden shadow-md">
        <CardContent className="p-0">
          <img
            src={chef.image}
            alt={chef.title}
            width={400}
            height={250}
            className="w-full h-48 object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="font-bold text-lg mb-1">{chef.title}</h3>
            <p className="text-sm text-gray-600">{chef.desc}</p>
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
            <h1  className="text-2xl font-bold text-blue-700 border-blue-300 mb-4">Why Choose Vira International for Chef Recruitment?</h1>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Verified & experienced Indian chefs</li>
              <li>Tailored recruitment process</li>
              <li>International culinary standards</li>
              <li>Visa & relocation assistance</li>
              <li>Multiple industry sectors: hotels, catering, remote work</li>
            </ul>
          </div>
          <img src="https://virainternational.com/images/asia-why-choose.jpg" alt="Chef team" width={500} height={300} className="rounded-md" />
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold">Benefits Of Hiring Indian Chefs With Vira International</h2>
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
