import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Handshake } from "lucide-react"

export default function AboutPage() {
  const coreValues = [
    {
      title: "Integrity",
      description: "Upholding honesty, transparency, and ethical practices in every recruitment process.",
    },
    {
      title: "Empowerment",
      description: "Enabling Nepal jobseekers to access quality international opportunities.",
    },
    {
      title: "Excellence",
      description: "Committing to high standards in candidate selection, client service, and compliance.",
    },
    {
      title: "Accountability",
      description: "Taking full responsibility for every placement, ensuring both client and candidate satisfaction.",
    },
    {
      title: "Respect",
      description: "Valuing cultural diversity and treating every individual with dignity and fairness.",
    },
    {
      title: "Compliance",
      description:
        "Adhering strictly to labour laws and international recruitment norms (e.g., POEAA, ILO, IATA, SCC, etc.).",
    },
  ]

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gray-50">
      {/* Hero Section */}
      <div className=" h-64 md:h-80 ">
        <Image
                 src="/about-banner.jpg"
                 alt="Customer satisfaction ratings"
                 height={60}
                 width={10000}
                 className="object-cover h-full"
                 
               />
      </div>

      {/* About Us Section */}
      <div className="container w-11/12 mx-auto px-4 py-12 -mt-8 relative z-10">
        <div className="mb-8">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
            About Us
          </Badge>
        </div>

        {/* Main Content */}
      <div className="grid w-full lg:grid-cols-3 gap-8 mb-16 items-center">
  {/* Text Section - Span 2 columns on large screens */}
  <div className="space-y-6 lg:col-span-2 ">
    <p className="text-gray-700 leading-relaxed text-justify">
      Sadiksha Overseas Pvt. Ltd. is Nepal’s trusted partner in ethical and efficient international recruitment. With a strong vision to empower Nepali talent globally, we specialize in connecting skilled and aspiring professionals with reputable employers across the Middle East, Asia, and beyond.
    </p>

    <p className="text-gray-700 leading-relaxed text-justify">
      Rooted in integrity, respect, and compliance, Sadiksha Overseas offers end-to-end recruitment solutions in key sectors including hospitality, construction, healthcare, F&B, and service industries. Our approach ensures zero exploitation, high retention, and long-term partnerships—benefiting both clients and candidates alike.
    </p>

    <p className="text-gray-700 leading-relaxed text-justify">
      At Sadiksha, we don’t just fill vacancies—we build careers and transform lives. Every placement we make is a promise of transparency, quality, and accountability, guided by international labor standards and local legal frameworks.
    </p>

    <p className="text-gray-700 leading-relaxed text-justify">
      Whether you’re a global employer seeking dependable manpower or a Nepali jobseeker ready to pursue your dream abroad, Sadiksha Overseas stands as your reliable bridge to a brighter, borderless future.
    </p>
  </div>

  {/* Image Section */}
  <div className="flex justify-center lg:justify-end">
    <div className="relative sm:w-[340px] sm:h-[380px]">
      <Image
        src="/about-1.jpg"
        alt="Professional chef in white uniform"
        fill
        className="rounded-lg w-full h-full shadow-lg object-cover"
      />
    </div>
  </div>
</div>


        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="bg-white shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image src={"/logo.png"} width={200} height={40} alt="spect"></Image>
              </div>
              <h3 className="text-xl font-semibold text-[#0076A4] mb-4">OUR MISSION</h3>
              <p className="text-gray-600 leading-relaxed text-justify">
                To connect skilled and aspiring Nepal professionals with reputable global employers through transparent,
                ethical, and efficient recruitment services. We are committed to uplifting lives, supporting economic
                development, and setting benchmarks in workforce mobility, compliance, and client satisfaction.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image src={"/md.jpg"} className="rounded-full" width={50} height={50} alt="spect"></Image>
              </div>
              <h3 className="text-xl font-semibold  text-[#0076A4] mb-4">OUR VISION</h3>
              <p className="text-gray-600 leading-relaxed text-justify">
                To become Nepal's most trusted gateway for global employment, empowering Nepal talent to thrive on the
                world stage while upholding dignity, ethics, and excellence in international recruitment.
              </p>
            </CardContent>
          </Card>
        </div>

      <section className="bg-white p-6 sm:p-10 md:p-12 rounded-lg shadow-md flex flex-col items-center   max-w-5xl mx-auto">
  <div className="text-center mb-6">
    <Image src="/arrow.png" width={40}height={40} alt="Logo Icon" className="mx-auto h-10 mb-2" />
    <h2 className="text-2xl font-bold text-[#0076A4]">Core Values</h2>
    <h3 className="text-xl font-bold text-[#0076A4] mt-1">
      {/* International Recruitment Agency */}
    </h3>
  </div>

  <ul className="space-y-3 text-gray-700 text-[16px] leading-relaxed">
    <li>
      Integrity – Upholding honesty, transparency, and ethical practices in every recruitment process.
    </li>
    <li>
     Empowerment – Enabling Nepali jobseekers to access quality international opportunities.
    </li>
    <li>
      Excellence – Committing to high standards in candidate selection, client service, and compliance.
    </li>
    <li>
   Accountability – Taking full responsibility for every placement, ensuring both client and candidate satisfaction.
    </li>
    <li>
      Respect – Valuing cultural diversity and treating every individual with dignity and fairness.
    </li>
    <li>
      Compliance – Adhering strictly to labour laws and international recruitment norms (e.g., POEA, ILO, IATA, GCC, etc.).
    </li>
  </ul>
</section>



      
      </div>
    </div>
  )
}
