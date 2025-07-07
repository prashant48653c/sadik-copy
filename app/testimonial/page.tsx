import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

export default function TestimonialsPage() {
  const testimonials = [
    {
      id: 1,
      company: "Kylie Macfarlane Supreme Global Services Solutions",
      tagline: "We Supreme",
      logo: "/T-logo.jpg",
      testimonial:
        "Working with this team has been absolutely incredible. Their attention to detail and commitment to excellence has transformed our business operations completely.",
      author: "Kylie Macfarlane",
      position: "CEO",
      rating: 5,
    },
    {
      id: 2,
      company: "TechFlow Innovations",
      tagline: "Innovation First",
      logo: "/T-logo.jpg",
      testimonial:
        "The level of professionalism and expertise delivered exceeded all our expectations. Our project was completed on time and within budget.",
      author: "Michael Chen",
      position: "CTO",
      rating: 5,
    },
    {
      id: 3,
      company: "Global Dynamics Corp",
      tagline: "Driving Success",
      logo: "/T-logo.jpg",
      testimonial:
        "Outstanding service and support throughout our entire partnership. They truly understand what it means to deliver quality solutions.",
      author: "Sarah Johnson",
      position: "Operations Director",
      rating: 5,
    },
    {
      id: 4,
      company: "NextGen Solutions",
      tagline: "Future Ready",
      logo: "/T-logo.jpg",
      testimonial:
        "Their innovative approach and dedication to customer satisfaction has made them our go-to partner for all major projects.",
      author: "David Rodriguez",
      position: "Project Manager",
      rating: 5,
    },
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="/testimonial.jpg"
          alt="Customer satisfaction ratings"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/20" />
      </div>
      <div className="w-full flex flex-col items-center">

      {/* Testimonials Section */}
      <div className="container mx-auto w-11/12 px-4 py-12 -mt-8 relative z-10">
        <div className="mb-8">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
            Testimonials
          </Badge>
          {/* <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experience
            working with us.
          </p> */}
        </div>

        <div className="grid gap-6 max-w-4xl">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center">
                      <Image
                        src={testimonial.logo || "/placeholder.svg"}
                        alt={`${testimonial.company} logo`}
                        width={40}
                        height={40}
                        className="rounded-full w-full h-full border-4 border-[#00FFEF]"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{testimonial.company}</h3>
                      <p className="text-sm text-cyan-600 font-medium">{testimonial.tagline}</p>
                    </div>

                    <div className="mb-4">
                      <Quote className="w-5 h-5 text-gray-400 mb-2" />
                      <p className="text-gray-700 leading-relaxed italic">"{testimonial.testimonial}"</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{testimonial.author}</p>
                        <p className="text-sm text-gray-600">{testimonial.position}</p>
                      </div>
                      <div className="flex items-center gap-1">{renderStars(testimonial.rating)}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

       
      </div>
      </div>
    </div>
  )
}
