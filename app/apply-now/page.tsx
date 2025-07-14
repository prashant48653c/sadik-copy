"use client"

import { useState } from "react"
import { addContact } from "@/service/contact.service" 
import toast from "react-hot-toast"

export default function Component() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    resume: null as File | null
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData(prev => ({
      ...prev,
      resume: file
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.phoneNumber || !formData.resume) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)

    try {
      const submitData = new FormData()
      submitData.append("name", formData.name)
      submitData.append("email", formData.email)
      submitData.append("phoneNumber", formData.phoneNumber)
      submitData.append("resume", formData.resume)

      const response = await addContact(submitData)
      
      if (response) {
        toast.success("Application submitted successfully!")
        // Reset form
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          resume: null
        })
        // Reset file input
        const fileInput = document.getElementById("resume") as HTMLInputElement
        if (fileInput) fileInput.value = ""
      }
    } catch (error) {
      console.error("Error submitting application:", error)
      toast.error("Failed to submit application. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">
        <img
          src="https://virainternational.com/images/apply-now-banner.jpg"
          alt="Hospitality professionals working in restaurant kitchen and dining area"
          width={1200}
          height={400}
          className="w-full h-[400px] object-cover"
        />
      </div>

      <div className="w-11/12 mx-auto px-4 py-8">
        <div className="mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl font-bold text-blue-600 mb-6">Apply Now - Join Global Opportunities with Sadiksha Overseas</h1>
              <p className="text-gray-700 mb-4">
                At Sadiksha Overseas, we connect skilled, semi-skilled, and general workers from Nepal, India, Bangladesh, and Sri Lanka with trusted job placements in top destinations like the UAE, Qatar, Bahrain, Kuwait, Oman, Singapore, Japan, and Malaysia. Whether you're an electrician, chef, cleaner, or farm worker — your skills deserve a global platform.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://virainternational.com/images/apply-1.jpg"
                alt="Hospitality professionals working in hotel environment"
                className="w-full max-w-md h-64 object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-6">Why Apply Through Sadiksha Overseas?</h2>
            <div className="gap-8">
              <div>
                <div className="flex items-start mb-4">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Ethical, Transparent Recruitment:</h3>
                    <p className="text-gray-700">
                      We prioritize fairness and honesty in every step of your job journey abroad.
                    </p>
                  </div>
                </div>
                <div className="flex items-start mb-4">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Full Support – From Trade Test to Visa:</h3>
                    <p className="text-gray-700">
                      We assist you with trade testing, interviews, medicals, visa processing, and travel arrangements.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start mb-4">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">After-Deployment Care:</h3>
                    <p className="text-gray-700">
                      We provide orientation before departure and stay in touch to ensure you're supported abroad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-blue-600 mb-8">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Submit Your Application:</h3>
                    <p className="text-gray-700">Fill in the application form with your basic details and job preference.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Get Shortlisted:</h3>
                    <p className="text-gray-700">If your profile matches, our team will contact you.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Trade Test & Interview:</h3>
                    <p className="text-gray-700">You'll be guided through job-specific trade testing and interviews with employers.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 text-lg">►</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">Visa & Pre-Departure:</h3>
                    <p className="text-gray-700">We handle visa, documentation, and provide orientation for your success abroad.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="https://virainternational.com/images/apply-2.jpg"
                alt="Hand pressing apply button on keyboard"
                className="w-full max-w-md h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="mb-8 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Start Your Career</h2>
          <p className="text-gray-700 mb-4">Submit your resume and let Sadiksha Overseas help you find the perfect opportunity.</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                Name: <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Your Name"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email: <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Your Email"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="phoneNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Phone Number: <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Your Phone Number"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="resume" className="block text-gray-700 text-sm font-bold mb-2">
                Resume: <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                id="resume"
                name="resume"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Accepted formats: PDF, DOC, DOCX (Max size: 5MB)
              </p>
            </div>
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}