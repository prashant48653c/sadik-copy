"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { getService, Service } from "@/service/service";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/team", label: "Team" },
    { href: "/testimonial", label: "Testimonials" },
    { href: "/blog", label: "Blogs" },
    { href: "/contact", label: "Contact" },
  ];

  // Fetch services on component mount
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const servicesData = await getService();
        setServices(servicesData);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  const isServicePage = pathname.startsWith("/service");

  return (
    <header className="bg-white flex z-50 sticky top-0 h-fit flex-col items-center justify-center shadow-sm">
      <div className=" mx-auto w-11/12 ">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="m-0 p-1 h-fit overflow-hidden flex items-center">
            <Link href="/" className="p-0 m-0">
              <Image
                src="/log.gif"
                width={110}
                height={100}
                alt="Sadikshya Logo"
                className="object-contain"
              />
            </Link>
          </div>

          <nav className="hidden lg:flex items-center font-semibold space-x-8">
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
                  isServicePage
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Items */}
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md border transition-all duration-200 transform ${
                  isServicesOpen
                    ? "opacity-100 translate-y-0 visible"
                    : "opacity-0 -translate-y-2 invisible"
                }`}
              >
                {servicesLoading ? (
                  <div className="px-4 py-2 text-sm text-gray-500">
                    Loading services...
                  </div>
                ) : services.length > 0 ? (
                  services.map((service) => (
                    <Link
                      key={service.id}
                      href={`/service/${service.id}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors capitalize"
                    >
                      {service.serviceType}
                    </Link>
                  ))
                ) : (
                  <div className="px-4 py-2 text-sm text-gray-500">
                    No services available
                  </div>
                )}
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

          {/* Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <Button
              onClick={() => router.push("/hire-us")}
              className="light-blue-bg hover:bg-cyan-500 dark-blue font-medium px-4 lg:px-6 text-sm lg:text-base"
            >
              Hire Us ➤
            </Button>
            <Button
              onClick={() => router.push("/apply-now")}
              className="light-blue-bg hover:bg-cyan-500 dark-blue font-medium px-4 lg:px-6 text-sm lg:text-base"
            >
              Apply Now ➤
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 text-gray-600 hover:text-blue-600 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                isMobileMenuOpen ? "rotate-90" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t transition-all duration-300 transform ${
            isMobileMenuOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-4 invisible"
          }`}
        >
          <div className="container mx-auto w-11/12 py-4">
            <nav className="flex flex-col space-y-4">
              {/* Mobile Navigation Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileNavClick}
                  className={`${
                    pathname === link.href
                      ? "text-[#0063E0] font-bold"
                      : "text-gray-600 hover:text-blue-600"
                  } py-2 px-4 transition-all rounded-md hover:bg-blue-50`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Services Section */}
              <div className="border-t pt-4">
                <button
                  className={`w-full flex items-center justify-between text-left py-2 px-4 rounded-md hover:bg-blue-50 transition-all ${
                    isServicePage
                      ? "text-[#0063E0] font-bold"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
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
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Mobile Services Dropdown */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isServicesOpen
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="ml-4 mt-2 space-y-2">
                    {servicesLoading ? (
                      <div className="py-2 px-4 text-sm text-gray-500">
                        Loading services...
                      </div>
                    ) : services.length > 0 ? (
                      services.map((service) => (
                        <Link
                          key={service.id}
                          href={`/service/${service.id}`}
                          onClick={handleMobileNavClick}
                          className="block py-2 px-4 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors rounded-md capitalize"
                        >
                          {service.heading}
                        </Link>
                      ))
                    ) : (
                      <div className="py-2 px-4 text-sm text-gray-500">
                        No services available
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile CTA Buttons */}
              <div className="flex flex-col sm:hidden space-y-3 border-t pt-4">
                <Button
                  onClick={() => {
                    router.push("/hire-us");
                    handleMobileNavClick();
                  }}
                  className="light-blue-bg hover:bg-cyan-500 dark-blue font-medium px-6 w-full"
                >
                  Hire Us ➤
                </Button>
                <Button
                  onClick={() => {
                    router.push("/apply-now");
                    handleMobileNavClick();
                  }}
                  className="light-blue-bg hover:bg-cyan-500 dark-blue font-medium px-6 w-full"
                >
                  Apply Now ➤
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
