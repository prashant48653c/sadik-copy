import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
const Service = () => {
  return (
     <section className="dark-blue-bg w-full flex flex-col items-center justify-center py-16">
        <div className="container mx-auto w-11/12">
       <div className=" py-8 mb-10 ">
      <div className="relative inline-block">
        {/* Text */}
        <h2 className="text-white text-4xl font-bold relative z-10">
          Our Services
        </h2>

  
      </div>
    </div>


          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[
              { name: "Construction", image: "/construction.jpg" },
              { name: "Housekeeping", image: "/housekeeping.jpg" },
              { name: "F&B", image: "/f&b.jpg" },
              { name: "Live Stock", image: "/livestock.jpg" },
              { name: "Oil Field", image: "/oilfield.jpg" },
              { name: "Services", image: "/service.jpg" },
            ].map((service, index) => (
              <Card key={index} className=" rounded-lg  border-none shadow-md  overflow-hidden p-0 m-0">
                <CardContent className="p-0 ">
                  <div className="h-32 ">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                  <div className="py-4 text-center">
                    <h3 className="font-semibold text-gray-800">{service.name}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Service