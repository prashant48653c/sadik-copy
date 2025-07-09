import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

export default function Component() {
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
            <h1 className="text-3xl font-bold text-blue-600 mb-6">Apply For Global Hospitality Careers</h1>
            <p className="text-gray-700 mb-4">
              Vira International specializes in connecting skilled hospitality professionals with top employers
              worldwide. Whether you're an experienced chef, hotel manager or looking for a role in the fast-paced food
              service industry, we have opportunities in leading hotels, resorts and restaurant chains.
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
          <h2 className="text-2xl font-bold text-blue-600 mb-6">Why Apply Through Vira International?</h2>
          <div className=" gap-8">
            <div>
              <div className="flex items-start mb-4">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Extensive Global Network:</h3>
                  <p className="text-gray-700">
                    We partner with prestigious brands like Hilton, Marriott and Accor, ensuring you access to the best
                    roles.
                  </p>
                </div>
              </div>
              <div className="flex items-start mb-4">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Comprehensive Support:</h3>
                  <p className="text-gray-700">
                    From resume preparation to visa processing, our team guides you through every step.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start mb-4">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Career Growth:</h3>
                  <p className="text-gray-700">
                    Work in dynamic environments that offer opportunities for learning and advancement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12 bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-blue-600 mb-8">How To Apply</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="space-y-6">
              <div className="flex items-start">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Browse Open Positions:</h3>
                  <p className="text-gray-700">Explore our job listings tailored to your expertise.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Submit Your Application:</h3>
                  <p className="text-gray-700">Fill out our application form and upload your CV.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Interview Process:</h3>
                  <p className="text-gray-700">
                    Selected candidates will be contacted for interviews with our clients.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-3 text-lg">►</span>
                <div>
                  <h3 className="font-semibold text-gray-800">Begin Your Journey:</h3>
                  <p className="text-gray-700">
                    If successful, we'll assist you with all necessary formalities to start your new role.
                  </p>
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
        <p className="text-gray-700 mb-4">Submit your resume and let us help you find the perfect opportunity.</p>
        <form>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
              Name:
            </label>
            <input
              type="text"
              id="name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Your Name"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email:
            </label>
            <input
              type="email"
              id="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Your Email"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="resume" className="block text-gray-700 text-sm font-bold mb-2">
              Resume:
            </label>
            <input
              type="file"
              id="resume"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            />
          </div>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
      </div>
    </div>
  )
}
