"use client"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {getTestimonial,Testimonial} from "@/service/testimonial.service"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { Skeleton } from "@/components/ui/skeleton"
export default function TestimonialsPage() {
 const [testimonial,setTestimonial]=useState<Testimonial[]>([]);
 const [loading,setLoading]=useState(true)
 useEffect(()=>{
   async function fetchTestimonial(){
     try {
      const responce = await getTestimonial();
      if(responce){
        setLoading(false);
        setTestimonial(responce);
      }
    } catch (error) {
      toast("No testimonial found")
      setLoading(false)
    }
   }
   fetchTestimonial()
 },[])
   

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
          {loading? 
         <Card className="bg-white shadow-sm">
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center">
          <Skeleton className="w-full h-full rounded-full" />
        </div>
        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-1/2" /> {/* title */}
          <Skeleton className="h-4 w-1/3" /> {/* subtitle */}
          <Skeleton className="h-4 w-full" /> {/* content line 1 */}
          <Skeleton className="h-4 w-5/6" /> {/* content line 2 */}
          <Skeleton className="h-4 w-2/3" /> {/* content line 3 */}
        </div>
      </div>
    </CardContent>
  </Card>

          : testimonial.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center">
                      <Image
                        src={testimonial.logo || "/placeholder.svg"}
                        alt={`${testimonial.logo} logo`}
                        width={40}
                        height={40}
                        className="rounded-full w-full h-full border-4 border-[#00FFEF]"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{testimonial.title}</h3>
                      <p className="text-sm text-cyan-600 font-medium">{testimonial.subtitle}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed italic">{testimonial.content}</p>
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
