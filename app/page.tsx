import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white flex sticky top-0 h-16 z-10 flex-col items-center justify-center shadow-sm">
        <div className="container mx-auto w-10/12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="m-0 p-0 ">
              <Image className="p-0 m-0" src={"/logo.png" } width={120} height={20} alt="sadikshya"></Image>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center font-semibold space-x-8">
              <Link href="#" className="dark-blue  hover:text-blue-700">
                Home
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                About
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Team
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Our Services
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Testimonials
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Our Clients
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Blogs
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Contact
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-3">
              <Button className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6">Hire Us ➤</Button>
              <Button className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6">Apply Now ➤</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative ">
        <div className="h-[550px] relative">
          <Image src="/hero_img.jpg" alt="Sadiksha Overseas Team" fill className="object-cover" priority />
        </div>

        {/* Statistics Bar */}
        <div className="light-blue-bg w-full flex items-center justify-center  py-8">
          <div className=" w-10/12 ">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
              <div className="border-r border-[#24C0DD] pr-4">
                <h3 className="text-3xl font-bold text-black">20+</h3>
                <p className="text-black font-medium">Years</p>
              </div>
              <div className="border-r border-[#24C0DD] pr-4">

                <h3 className="text-3xl font-bold text-black">1500+</h3>
                <p className="text-black font-medium">Placements</p>
              </div>
              <div className="border-r border-[#24C0DD] pr-4">

                <h3 className="text-3xl font-bold text-black">10+</h3>
                <p className="text-black font-medium">Services</p>
              </div>
              <div className="border-r border-[#24C0DD] pr-4">

                <h3 className="text-3xl font-bold text-black">5+</h3>
                <p className="text-black font-medium">Countries Served</p>
              </div>
              <div className="border-r border-[#24C0DD] pr-4">

                <h3 className="text-3xl font-bold text-black">30+</h3>
                <p className="text-black font-medium">Team</p>
              </div>
              <div >

                <h3 className="text-3xl font-bold text-black">5000+</h3>
                <p className="text-black font-medium">Database</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="dark-blue-bg w-full flex flex-col items-center justify-center py-16">
        <div className="container mx-auto w-11/12">
       <div className=" py-8 mb-10 ">
      <div className="relative inline-block">
        {/* Text */}
        <h2 className="text-white text-4xl font-bold relative z-10">
          Our Services
        </h2>

        {/* SVG Underline */}
        <svg
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-0"
          width="180"
          height="24"
          viewBox="0 0 180 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 18 C50 28, 130 5, 178 16"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>


          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[
              { name: "Construction", image: "/construction.jpg" },
              { name: "Housekeeping", image: "/housekeeping.jpg" },
              { name: "F&B", image: "/f&b.jpg" },
              { name: "Live Stock", image: "/livestock.jpg" },
              { name: "Oil Field", image: "/oilfield.jpg" },
              { name: "Services", image: "/service.jpg" },
            ].map((service, index) => (
              <Card key={index} className=" rounded-lg  border-none shadow-md  overflow-hidden p-0 m-0">
                <CardContent className="p-0 ">
                  <div className="h-32 ">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                  <div className="py-4 text-center">
                    <h3 className="font-semibold text-gray-800">{service.name}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="py-16 w-full flex flex-col items-center justify-center bg-gray-50">
  <div className="container mx-auto w-10/12">
    <h2 className="text-4xl font-bold text-center mb-12">
      Our <span className="text-blue-800">Partners</span>
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-8">
      {["Fairmont", "Four Seasons", "Caesars", "Centara", "JW Marriott", "Marsa Malaz"].map((partner, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg  h-24"
        >
          <Image
            src={`/logo${index + 1}.jpg`}
            alt={`${partner} logo`}
            width={100}
            height={50}
            className="w-full h-full"
          />
        </div>
      ))}
    </div>

    {/* Pagination dots */}
    <div className="flex justify-center space-x-2">
      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
    </div>
  </div>
</section>

      {/* Welcome Section */}
      <section className="py-16 w-full flex flex-col items-center justify-center ">
        <div className="container mx-auto w-10/12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-center relative inline-block">
      Welcome To{" "}
      <span className="relative inline-block text-blue-600 z-10">
        Sadiksha Overseas
        <svg
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-[-1]"
          width="220"
          height="24"
          viewBox="0 0 220 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 18 C60 28, 160 5, 218 16"
            stroke="#2563EB" 
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Vira International founded in 1991, are a Government of India, Ministry of External Affairs
                  regist050001:2015Certified company focused primarily onInternational recruitment and training within
                  the hospitality industry. Since our inception in 1991 we have assisted our clients with recruitment of
                  qualified and experienced hotel, catering and restaurant staff and workers, with over 3 decades of
                  recruitment experience we have had the privilege to work with some of the very best luxury hotel
                  chains, leading quick service restaurants and fast food restaurants and the world's largest Catering &
                  Facility Management companies
                </p>

                <p>
                  Vira International founded in 1991, are a Government of India, Ministry of External Affairs
                  regist050001:2015Certified company focused primarily onInternational recruitment and training within
                  the hospitality industry. Since our inception in 1991 we have assisted our clients with recruitment of
                  qualified and experienced hotel, catering and restaurant staff and workers, with over 3 decades of
                  recruitment experience we have had the privilege to work with some of the very best luxury hotel
                  chains, leading quick service restaurants and fast food restaurants and the world's largest Catering &
                  Facility Management companies
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <Image
                src="/welcomeimage.jpg"
                alt="Worker in safety gear"
                width={300}
                height={300}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="container mx-auto w-10/12">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo and Social */}
          <div className="relative">
            <div className="flex items-center space-x-2 mb-4">
              <Image src={"/logo.png"} width={100} height={30} alt="Sadiksha Overseas Logo" />
            </div>

            <div className="mb-4">
              <div className="relative inline-block mb-2">
                <h4 className="font-medium text-sm relative z-10">Be Social</h4>
                <svg
                  className="absolute -bottom-2 left-0 z-0"
                  width="50"
                  height="10"
                  viewBox="0 0 50 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line x1="0" y1="5" x2="50" y2="5" stroke="#A7D129" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex space-x-4 mt-2">
                <Facebook className="w-5 h-5 text-white hover:text-lime-400 cursor-pointer transition-colors duration-200" />
                <Twitter className="w-5 h-5 text-white hover:text-lime-400 cursor-pointer transition-colors duration-200" />
                <Instagram className="w-5 h-5 text-white hover:text-lime-400 cursor-pointer transition-colors duration-200" />
                <Linkedin className="w-5 h-5 text-white hover:text-lime-400 cursor-pointer transition-colors duration-200" />
                <Youtube className="w-5 h-5 text-white hover:text-lime-400 cursor-pointer transition-colors duration-200" />
              </div>
            </div>

            <p className="text-sm text-white font-medium">Statutory Requirements</p>

            {/* Vertical border for larger screens */}
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Quick Links */}
          <div className="relative">
            <div className="relative inline-block mb-4">
              <h4 className="font-medium text-sm relative z-10">Quick Links</h4>
              <svg
                className="absolute -bottom-2 left-0 z-0"
                width="70"
                height="10"
                viewBox="0 0 70 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0" y1="5" x2="70" y2="5" stroke="#A7D129" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>

            <ul className="space-y-1 text-sm font-light">
              {[
                "Home",
                "About Us",
                "Our Team",
                "Testimonials",
                "Our Clients",
                "Blogs",
                "Contact",
                "Privacy Policy",
              ].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="hover:text-lime-400 transition-colors duration-200">
                    <span className="text-lime-400 font-bold mr-1">»</span>
                    <span className="text-white">{link}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Vertical border for larger screens */}
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Accreditations */}
          <div className="relative">
            <div className="relative inline-block mb-4">
              <h4 className="font-medium text-sm relative z-10">Accreditations</h4>
              <svg
                className="absolute -bottom-2 left-0 z-0"
                width="100"
                height="10"
                viewBox="0 0 100 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0" y1="5" x2="100" y2="5" stroke="#A7D129" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>

            <div className="p-3  rounded-lg bg-gray-900/30">
              <Image
                src="/footer.png?height=150&width=180"
                alt="Accreditations"
                width={180}
                height={150}
                className="rounded"
              />
            </div>

            {/* Vertical border for larger screens */}
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Contact Us */}
          <div>
            <div className="relative inline-block mb-4">
              <h4 className="font-medium text-sm relative z-10">Contact Us</h4>
              <svg
                className="absolute -bottom-2 left-0 z-0"
                width="80"
                height="10"
                viewBox="0 0 80 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0" y1="5" x2="80" y2="5" stroke="#A7D129" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>

            <div className="space-y-4 text-sm text-white font-light">
              <div className="p-3 border-l-2 border-lime-400 bg-gray-900/20">
                <p>
                  <strong className="font-medium text-lime-400">Address:</strong>
                  <br />
                  4th Floor, Wing-Twin Arcade,
                  <br />
                  Military Road, Marol, Andheri (East),
                  <br />
                  Mumbai - 400059
                </p>
              </div>

              <div className="p-3 border-l-2 border-lime-400 bg-gray-900/20">
                <p>
                  <strong className="font-medium text-lime-400">Email:</strong>
                  <br />
                  info@virainternational.com
                </p>
              </div>

              <div className="p-3 border-l-2 border-lime-400 bg-gray-900/20">
                <p>
                  <strong className="font-medium text-lime-400">Phone:</strong>
                  <br />
                  +91 2229 200 000
                  <br />
                  +91 2224 056 7777
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom border separator */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-400">© 2024 Sadiksha Overseas. All rights reserved.</p>
        </div>
      </div>
    </footer>
    </div>
  )
}
