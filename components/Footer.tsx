import Image from 'next/image'
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"
import Link from 'next/link'

const Footer = () => {
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/team", label: "Our Team" },
    { href: "/testimonial", label: "Testimonials" },
    { href: "/blog", label: "Blogs" },
    { href: "/contact", label: "Contact" },
  ]

  const serviceLinks = [
    { href: "/service/construction", label: "Construction" },
    { href: "/service/housekeeping", label: "Housekeeping" },
    { href: "/service/fnb", label: "F&B" },
    { href: "/service/livestock", label: "Live Stock" },
    { href: "/service/oilfield", label: "Oil Field Services" },
  ]

  return (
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
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-lime-400 transition-colors duration-200">
                    <span className="text-lime-400 font-bold mr-1">»</span>
                    <span className="text-white">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Vertical border for larger screens */}
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Services */}
          <div className="relative">
            <div className="relative inline-block mb-4">
              <h4 className="font-medium text-sm relative z-10">Our Services</h4>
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

            <ul className="space-y-1 text-sm font-light">
              {serviceLinks.map((service, idx) => (
                <li key={idx}>
                  <Link href={service.href} className="hover:text-lime-400 transition-colors duration-200">
                    <span className="text-lime-400 font-bold mr-1">»</span>
                    <span className="text-white">{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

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
          <p className="text-sm text-gray-400">© 2025 Sadiksha Overseas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer