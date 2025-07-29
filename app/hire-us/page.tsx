"use client"
import { Button } from "@/components/ui/button"
import ServiceFooter from "@/components/service-footer";
import { useRouter } from "next/navigation";
export default function HirePage() {
  const router = useRouter();
  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <div className="relative">
        <img
          src="https://virainternational.com/images/hire-us-banner.jpg"
          alt="Sadiksha Overseas recruitment banner"
          className="w-full h-[400px] object-cover"
        />
      </div>

      <div className="max-w-11/12 mx-auto px-4 md:px-8 py-12 space-y-20">
        {/* Intro Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="text-justify">
            <h1 className="text-4xl font-bold text-blue-800 mb-6">Hire Sadiksha Overseas</h1>
            <p className="text-gray-700 mb-4 text-lg">
              <strong>Trusted Manpower Partner Across Asia-Pacific & Middle East</strong>
            </p>
            <p className="text-gray-700 mb-4">
              At Sadiksha Overseas, we don't just connect employers with job seekers – we build workforce solutions that empower your business. Whether you're in construction, hospitality, oil & gas, housekeeping, livestock, or healthcare, we provide skilled, semi-skilled, and general manpower from Nepal, India, Bangladesh, and Sri Lanka – trained, experienced, and ready for global deployment.
            </p>
            <p className="text-gray-700">
              When you choose Sadiksha Overseas, you're choosing reliability, quality, and professionalism. Let's discuss your staffing needs today.
            </p>
            <Button onClick={()=>router.push("/contact")} className="mt-6">Contact Us</Button>
          </div>
          <div className="flex justify-center">
            <img
              src="https://virainternational.com/images/hire-1.jpg"
              alt="Sadiksha workers ready for deployment"
              className="w-full max-w-md h-80 object-cover rounded-lg shadow-md"
            />
          </div>
        </div>

   

      </div>
      <ServiceFooter/>
    </div>
  );
}
