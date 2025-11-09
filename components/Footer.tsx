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
    <div className="bg-black text-white py-8 sm:py-12 border-t border-gray-800">
      <div className="container mx-auto w-11/12 sm:w-10/12 px-4 sm:px-0">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-12">
          {/* Logo and Social */}
          <div className="relative">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <Image src={"/logo.png"} width={80} height={24} alt="Sadiksha Overseas Logo" className="w-20 sm:w-24" />
            </div>

            <div className="mb-3 sm:mb-4">
              <h4 className="font-medium text-xs sm:text-sm mb-2">Be Social</h4>
              <div className="flex space-x-3 sm:space-x-4 mt-2">
                <a href='https://www.facebook.com/profile.php?id=61559076539202'>
                  <Facebook className="w-4 sm:w-5 h-4 sm:h-5 text-white hover: cursor-pointer transition-colors duration-200" />
                </a>
                <a href="https://www.linkedin.com/company/sadiksha-overseas/?feedView=all">
                  <Linkedin className="w-4 sm:w-5 h-4 sm:h-5 text-white hover: cursor-pointer transition-colors duration-200" />
                </a>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white font-medium">Statutory Requirements</p>

            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Quick Links */}
          <div className="relative">
            <h4 className="font-medium text-xs sm:text-sm mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1 text-xs sm:text-sm font-light">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover: transition-colors duration-200">
                    <span className="font-bold mr-1">»</span>
                    <span className="text-white">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Certificates */}
       <div className=" relative ">
  <h4 className="font-medium text-xs sm:text-sm mb-3 sm:mb-4">Certificates</h4>
  
  {/* Example: link to license.pdf */}
  <a href="/license.pdf" target="_blank" rel="noopener noreferrer">
    <Image
      src="/image.png?height=150&width=180"
      alt="Accreditations"
      width={150}
      height={125}
      className="rounded w-36 sm:w-44 cursor-pointer"
    />
  </a>

  {/* Link to s.pdf */}
  <div className="mt-2 flex flex-col gap-2">
    <a 
      href="/license.pdf" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="text-white hover:underline text-xs sm:text-sm"
    >
      License 
    </a>
    <a 
      href="/s.pdf" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="text-white hover:underline text-xs sm:text-sm"
    >
      Permissions
    </a>
  </div>

  <div className="hidden md:block absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent"></div>
</div>


          {/* Contact Us */}
          <div>
            <h4 className="font-medium text-xs sm:text-sm mb-3 sm:mb-4">Contact Us</h4>
            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-white font-light">
              <div className="p-2 sm:p-3 bg-gray-900/20">
                <p>
                  <strong className="font-medium">Address:</strong><br />
                  Samakushi-26, Kathmandu, Nepal
                </p>
              </div>

              <div className="p-2 sm:p-3 bg-gray-900/20">
                <p>
                  <strong className="font-medium">Email:</strong><br />
                  info@sadiksha.com.np
                </p>
              </div>

              <div className="p-2 sm:p-3 bg-gray-900/20">
                <p>
                  <strong className="font-medium">Phone:</strong><br />
                  +977 9841992641
                </p>
              </div>

              <div className="p-2 sm:p-3 bg-gray-900/20">
                <p>
                  <strong className="font-medium">Website:</strong><br />
                  <a href="http://www.sadiksha.com.np" className="hover: transition-colors duration-200">
                    www.sadiksha.com.np
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-800 text-center">
          <p className="text-xs sm:text-sm text-gray-400">© 2025 Sadiksha Overseas. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer