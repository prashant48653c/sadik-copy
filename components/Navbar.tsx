"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

const Navbar = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/team", label: "Team" },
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
    <header className="bg-white flex z-50 sticky top-0 h-16 flex-col items-center justify-center shadow-sm">
      <div className="container mx-auto w-11/12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="m-0 p-0 h-16 overflow-hidden ">
            <Link href="/" className="flex items-center">
              <Image className="p-0 m-0" src="/logo.gif" width={80} height={20} alt="sadikshya" />
            </Link>
          </div>

          {/* Navigation */}
         {/* Navigation */}
<nav className="hidden md:flex items-center font-semibold space-x-8">
  {navLinks.slice(0, 3).map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={`${
        pathname === link.href
          ? "text-[#0063E0] font-bold border-b-2 border-[#0063E0]"
          : "text-gray-600 hover:text-blue-600"
      } pb-1 transition-all`}
    >
      {link.label}
    </Link>
  ))}

  {/* Services Dropdown */}
  <div
    className="relative"
    onMouseEnter={() => setIsServicesOpen(true)}
    onMouseLeave={() => setIsServicesOpen(false)}
  >
    <button
      className={`relative flex items-center gap-1 text-gray-600 hover:text-blue-600 pb-1 transition-all duration-200 ${
        pathname.startsWith("/services")
          ? "text-[#0063E0] font-bold border-b-2 border-[#0063E0]"
          : ""
      }`}
    >
      Services
      <svg
        className={`w-4 h-4 transition-transform duration-300 ease-in-out ${
          isServicesOpen ? "rotate-180" : "rotate-0"
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    {/* Dropdown Items */}
    <div
      className={`absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md border transition-all duration-200 transform ${
        isServicesOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
      }`}
    >
      {serviceLinks.map((service) => (
        <Link
          key={service.href}
          href={service.href}
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          {service.label}
        </Link>
      ))}
    </div>
  </div>

  {navLinks.slice(3).map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={`${
        pathname === link.href
          ? "text-[#0063E0] font-bold border-b-2 border-[#0063E0]"
          : "text-gray-600 hover:text-blue-600"
      } pb-1 transition-all`}
    >
      {link.label}
    </Link>
  ))}
</nav>


          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            <Button
              onClick={() => router.push("/hire-us")}
              className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6"
            >
              Hire Us ➤
            </Button>
            <Button
              onClick={() => router.push("/apply-now")}
              className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6"
            >
              Apply Now ➤
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
