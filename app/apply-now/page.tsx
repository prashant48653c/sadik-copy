"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { addContact,addEmployer } from "@/service/contact.service"
import toast from "react-hot-toast"

export default function Component() {
  // Career form state
  const [careerFormData, setCareerFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    resume: null as File | null
  })
  const [isCareerSubmitting, setIsCareerSubmitting] = useState(false)

  // Employer form state
  const [employerFormData, setEmployerFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phoneNumber: "",
    industry: "",
    jobTitle: "",
    location: "",
    requirements: "",
    urgency: "normal"
  })
  const [isEmployerSubmitting, setIsEmployerSubmitting] = useState(false)

  // Career form handlers
  const handleCareerInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCareerFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setCareerFormData(prev => ({
      ...prev,
      resume: file
    }))
  }

  const handleCareerSubmit = async () => {
    
    if (!careerFormData.name || !careerFormData.email || !careerFormData.phoneNumber || !careerFormData.resume) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsCareerSubmitting(true)

    try {
      const submitData = new FormData()
      submitData.append("name", careerFormData.name)
      submitData.append("email", careerFormData.email)
      submitData.append("phoneNumber", careerFormData.phoneNumber)
      submitData.append("resume", careerFormData.resume)

      const response = await addContact(submitData)
      
      if (response) {
        toast.success("Application submitted successfully!")
        setCareerFormData({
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
      setIsCareerSubmitting(false)
    }
  }

  // Employer form handlers
  const handleEmployerInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setEmployerFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleEmployerSubmit = async () => {
    
    if (!employerFormData.companyName || !employerFormData.contactPerson || !employerFormData.email || 
        !employerFormData.phoneNumber || !employerFormData.jobTitle || !employerFormData.location) {
      toast.error("Please fill in all required fields")
      return
    }

    setIsEmployerSubmitting(true)

    try {
      const response = await addEmployer(employerFormData)
      
      if (response) {
        toast.success("Request submitted successfully! We'll contact you soon.")
        // Reset form
        setEmployerFormData({
          companyName: "",
          contactPerson: "",
          email: "",
          phoneNumber: "",
          industry: "",
          jobTitle: "",
          location: "",
          requirements: "",
          urgency: "normal"
        })
      }
    } catch (error) {
      console.error("Error submitting employer request:", error)
      toast.error("Failed to submit request. Please try again.")
    } finally {
      setIsEmployerSubmitting(false)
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
          <Tabs defaultValue="career" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="career" className="text-lg font-semibold">Start Your Career</TabsTrigger>
              <TabsTrigger value="employer" className="text-lg font-semibold">Get Your Candidates</TabsTrigger>
            </TabsList>
            
            <TabsContent value="career" className="mt-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-blue-600 mb-2">Start Your Career</h2>
                  <p className="text-gray-700 mb-4">Submit your resume and let Sadiksha Overseas help you find the perfect opportunity.</p>
                </div>
                <div>
                  <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                      Name: <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={careerFormData.name}
                      onChange={handleCareerInputChange}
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
                      value={careerFormData.email}
                      onChange={handleCareerInputChange}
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
                      value={careerFormData.phoneNumber}
                      onChange={handleCareerInputChange}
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
                    onClick={handleCareerSubmit}
                    disabled={isCareerSubmitting}
                  >
                    {isCareerSubmitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="employer" className="mt-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-blue-600 mb-2">Get Your Candidates</h2>
                  <p className="text-gray-700 mb-4">Looking for skilled workers? Tell us your requirements and we'll find the perfect candidates for your business.</p>
                </div>
                <div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="companyName" className="block text-gray-700 text-sm font-bold mb-2">
                        Company Name: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={employerFormData.companyName}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Your Company Name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contactPerson" className="block text-gray-700 text-sm font-bold mb-2">
                        Contact Person: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="contactPerson"
                        name="contactPerson"
                        value={employerFormData.contactPerson}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Contact Person Name"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="employerEmail" className="block text-gray-700 text-sm font-bold mb-2">
                        Email: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="employerEmail"
                        name="email"
                        value={employerFormData.email}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Company Email"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="employerPhone" className="block text-gray-700 text-sm font-bold mb-2">
                        Phone Number: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="employerPhone"
                        name="phoneNumber"
                        value={employerFormData.phoneNumber}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Company Phone Number"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="industry" className="block text-gray-700 text-sm font-bold mb-2">
                        Industry:
                      </label>
                      <input
                        type="text"
                        id="industry"
                        name="industry"
                        value={employerFormData.industry}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="e.g., Hospitality, Construction, Healthcare"
                      />
                    </div>
                    <div>
                      <label htmlFor="jobTitle" className="block text-gray-700 text-sm font-bold mb-2">
                        Job Title/Position: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="jobTitle"
                        name="jobTitle"
                        value={employerFormData.jobTitle}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="e.g., Chef, Electrician, Cleaner"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="location" className="block text-gray-700 text-sm font-bold mb-2">
                        Job Location: <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={employerFormData.location}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="e.g., Dubai, Qatar, Singapore"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="urgency" className="block text-gray-700 text-sm font-bold mb-2">
                        Urgency:
                      </label>
                      <select
                        id="urgency"
                        name="urgency"
                        value={employerFormData.urgency}
                        onChange={handleEmployerInputChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      >
                        <option value="normal">Normal</option>
                        <option value="urgent">Urgent (Within 1 month)</option>
                        <option value="immediate">Immediate (Within 2 weeks)</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-6">
                    <label htmlFor="requirements" className="block text-gray-700 text-sm font-bold mb-2">
                      Additional Requirements:
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      value={employerFormData.requirements}
                      onChange={handleEmployerInputChange}
                      rows={4}
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      placeholder="Please describe specific skills, experience level, certifications, or any other requirements..."
                    />
                  </div>
                  <button
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleEmployerSubmit}
                    disabled={isEmployerSubmitting}
                  >
                    {isEmployerSubmitting ? "Submitting..." : "Submit Request"}
                  </button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}