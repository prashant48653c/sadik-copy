'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
const Navbar = () => {
  const pathname = usePathname()
  const router = useRouter()
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/team', label: 'Team' },
    // { href: '/services', label: 'Our Services' },
    { href: '/testimonial', label: 'Testimonials' },
    // { href: '/clients', label: 'Our Clients' },
    { href: '/blog', label: 'Blogs' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className="bg-white flex z-50 sticky top-0 h-16  flex-col items-center justify-center shadow-sm">
      <div className="container mx-auto w-11/12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="m-0 p-0 ">
            <Link href="/" className="flex items-center">           
            <Image className="p-0 m-0" src="/logo.png" width={120} height={20} alt="sadikshya" />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center font-semibold space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  pathname === link.href
                    ? 'text-[#0063E0] font-bold border-b-2 border-[#0063E0]'
                    : 'text-gray-600 hover:text-blue-600'
                } pb-1 transition-all`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            <Button onClick={()=>router.push("/hire-us")} className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6">Hire Us ➤</Button>
            <Button onClick={()=>router.push("/apply-now")} className="light-blue-bg hover:bg-cyan-500 text-black font-medium px-6">Apply Now ➤</Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
