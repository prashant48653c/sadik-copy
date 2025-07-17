import Image from 'next/image'
import { Facebook, Linkedin } from "lucide-react"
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

  return (
    <div className="bg-black text-white py-12 border-t border-gray-800">
      <div className="container mx-auto w-10/12">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo and Social */}
          <div className="relative">
            <div className="flex items-center space-x-2 mb-4">
              <Image src={"/logo.png"} width={100} height={30} alt="Sadiksha Overseas Logo" />
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-sm mb-2">Be Social</h4>
              <div className="flex space-x-4 mt-2">
                <a href='https://www.facebook.com/profile.php?id=61559076539202'>
                  <Facebook className="w-5 h-5 text-white hover: cursor-pointer transition-colors duration-200" />
                </a>
                <a href="https://www.linkedin.com/company/sadiksha-overseas/?feedView=all">
                  <Linkedin className="w-5 h-5 text-white hover: cursor-pointer transition-colors duration-200" />
                </a>
              </div>
            </div>

            <p className="text-sm text-white font-medium">Statutory Requirements</p>

            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Quick Links */}
          <div className="relative">
            <h4 className="font-medium text-sm mb-4">Quick Links</h4>
            <ul className="space-y-1 text-sm font-light">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover: transition-colors duration-200">
                    <span className=" font-bold mr-1">»</span>
                    <span className="text-white">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Certificates */}
          <div className="relative">
            <h4 className="font-medium text-sm mb-4">Certificates</h4>
            <Image
              src="/image.png?height=150&width=180"
              alt="Accreditations"
              width={180}
              height={150}
              className="rounded"
            />
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-medium text-sm mb-4">Contact Us</h4>
            <div className="space-y-4 text-sm text-white font-light">
              <div className="p-3  bg-gray-900/20">
                <p>
                  <strong className="font-medium ">Address:</strong><br />
                  Samakushi-26, Kathmandu, Nepal
                </p>
              </div>

              <div className="p-3  bg-gray-900/20">
                <p>
                  <strong className="font-medium ">Email:</strong><br />
                  info@sadiksha.com.np | sadiksha.com.np
                </p>
              </div>

              <div className="p-3  bg-gray-900/20">
                <p>
                  <strong className="font-medium ">Phone:</strong><br />
                   014980181 , 01488200
                </p>
              </div>

              <div className="p-3  bg-gray-900/20">
                <p>
                  <strong className="font-medium ">Website:</strong><br />
                  <a href="http://www.sadiksha.com.np" className="hover: transition-colors duration-200">
                    www.sadiksha.com.np
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-400">© 2025 Sadiksha Overseas. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
