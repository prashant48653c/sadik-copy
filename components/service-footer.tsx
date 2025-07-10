import React from 'react'
import { useRef } from 'react'
const ServiceFooter = () => {
    const countries = [
  { name: 'UAE', code: 'ae' },
  { name: 'Qatar', code: 'qa' },
  { name: 'Oman', code: 'om' },
  { name: 'Bahrain', code: 'bh' },
  { name: 'Kuwait', code: 'kw' },
  { name: 'Singapore', code: 'sg' },
  { name: 'Malaysia', code: 'my' },
  { name: 'Japan', code: 'jp' },
]
     const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -200 : 200,
        behavior: 'smooth',
      })
    }
  }
  return (
    <div className='w-full'>
         <section className="bg-white py-16">
  <div className="max-w-11/12 mx-auto px-6">
    <h2 className="text-cyan-700 text-2xl md:text-3xl font-semibold text-center mb-12">
      How Our Chef Recruitment Process Works
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {[
        {
          title: "Initial Consultation",
          desc: "Understanding your culinary needs.",
          icon: "https://virainternational.com/images/talk.png",
        },
        {
          title: "Candidate Selection",
          desc: "Presenting a curated list of chefs.",
          icon: "https://virainternational.com/images/counting.png",
        },
        {
          title: "Interviews & Trade Tests",
          desc: "Ensuring the best fit.",
          icon: "https://virainternational.com/images/interview.png",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className="flex items-start gap-4 border border-gray-200 shadow-sm bg-white rounded-md p-4"
        >
          <img src={item.icon} alt={item.title} width={40} height={40} />
          <div>
            <h3 className="font-semibold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="flex justify-center items-center gap-6">
      {[
        {
          title: "Finalizing the Hire",
          desc: "Handling all documentation and visa processes.",
          icon: "https://virainternational.com/images/candidate.png",
        },
        {
          title: "Onboarding",
          desc: "Ensuring a smooth transition to your kitchen.",
          icon: "https://virainternational.com/images/onboarding.png",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className="flex items-center gap-4 border w-96  border-gray-200 shadow-sm bg-white rounded-md p-4"
        >
          <img src={item.icon} alt={item.title} width={40} height={40} />
          <div>
            <h3 className="font-semibold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
 <section className="dark-blue-bg py-12">
      <div className="max-w-11/12 mx-auto px-6">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">Countries We Serve</h2>
        <div className="relative">
        <div
  ref={scrollRef}
  className="flex overflow-x-auto space-x-4 scroll-smooth pb-2 scrollbar-hide"
>
            {countries.map((country) => (
              <div
                key={country.code}
                className="flex-shrink-0 w-40 bg-white rounded-md overflow-hidden text-center shadow-md"
              >
                <img
                  src={`https://flagcdn.com/w320/${country.code}.png`}
                  alt={country.name}
                  width={320}
                  height={200}
                  className="w-full h-24 object-cover"
                />
                <div className="py-2 font-medium text-gray-800 text-sm">{country.name}</div>
              </div>
            ))}
          </div>

          {/* Scroll Buttons */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-2 pr-2">
            <button
              onClick={() => scroll('left')}
              className="bg-white text-black px-2 py-1 border hover:bg-gray-200"
            >
              &lt;
            </button>
            <button
              onClick={() => scroll('right')}
              className="bg-white text-black px-2 py-1 border hover:bg-gray-200"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
      <section className="bg-white py-16 px-6 max-w-11/12 mx-auto space-y-12">
      {/* Intro */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-800 mb-2">Hire Sadiksha Overseas</h2>
        <h3 className="text-xl md:text-2xl font-medium text-cyan-600 mb-4">Trusted Manpower Partner Across Asia-Pacific</h3>
        <p className="text-gray-700 leading-relaxed">
          At Sadiksha Overseas, we don't just connect employers with job seekers – we build workforce solutions that
          empower your business. Whether you are in construction, hospitality, oil & gas, housekeeping, livestock, or
          healthcare, we provide skilled, semi-skilled, and general manpower from Nepal, India, Bangladesh, and Sri
          Lanka – trained, experienced, and ready for global deployment.
        </p>
      </div>

      {/* Why Hire */}
      <div>
        <h3 className="text-2xl font-semibold text-cyan-700 mb-4">Why Hire Through Sadiksha?</h3>
        <ul className="list-disc pl-5 space-y-3 text-gray-700">
          <li>
            <span className="font-medium text-black">Industry-Specific Expertise:</span> We understand each industry's
            challenges. Our recruitment consultants specialize in verticals like construction, hospitality, oilfield,
            agriculture, and facilities management, ensuring you get the right people.
          </li>
          <li>
            <span className="font-medium text-black">Asia's Trusted Talent Source:</span> Our access to a reliable,
            hard-working, and ready-to-mobilize workforce means we can meet even urgent staffing needs.
          </li>
          <li>
            <span className="font-medium text-black">Ethical, Transparent, and Compliant:</span> We follow international
            ethical recruitment standards, with end-to-end compliance – from trade testing and medicals to visa
            processing and orientation.
          </li>
          <li>
            <span className="font-medium text-black">End-to-End Recruitment Support:</span> From consultation to
            onboarding, we handle sourcing, testing, documentation, and orientation.
          </li>
        </ul>
      </div>

      {/* Sectors We Serve */}
      <div>
        <h3 className="text-2xl font-semibold text-cyan-700 mb-4">Sectors We Serve</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-gray-700">
          <div>• Construction & Infrastructure</div>
          <div>• Food & Beverage / Hospitality</div>
          <div>• Oil & Gas / Petrochemicals</div>
          <div>• Housekeeping & Facility Management</div>
          <div>• Livestock & Agricultural Support</div>
          <div>• Industrial Cleaning & General Labour</div>
        </div>
      </div>

      {/* Countries */}
      <div>
        <h3 className="text-2xl font-semibold text-cyan-700 mb-4">Countries We Serve</h3>
        <p className="text-gray-700">
          UAE, Qatar, Oman, Bahrain, Kuwait, Singapore, Malaysia, Japan, and beyond.
        </p>
      </div>

      {/* How It Works */}
      <div>
        <h3 className="text-2xl font-semibold text-cyan-700 mb-4">How It Works</h3>
        <ul className="list-disc pl-5 space-y-3 text-gray-700">
          <li><strong>Consultation:</strong> We begin with a detailed discussion about your requirements.</li>
          <li><strong>Candidate Matching:</strong> We source, test, and shortlist candidates who meet your needs.</li>
          <li><strong>Documentation & Processing:</strong> We handle all legal formalities for a hassle-free process.</li>
          <li><strong>Deployment & Support:</strong> Final orientation and smooth onboarding to your project site.</li>
        </ul>
      </div>

      {/* Closing CTA */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-bold text-cyan-800 mb-4">Let's Build the Future Together</h3>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          When you choose Sadiksha Overseas, you're choosing reliability, quality, and professionalism.
          Let’s discuss your staffing needs today.
        </p>
        <button className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold px-6 py-3 rounded">
          Contact Us Now
        </button>
      </div>
    </section>

    </div>
  )
}

export default ServiceFooter