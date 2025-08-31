"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import ServiceFooter from "@/components/service-footer";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getServiceById, Service as ServiceType } from "@/service/service";

const fallbackBenefits = [
  {
    title: "Industry Expertise",
    desc: "Professionally trained and experienced candidates.",
  },
  {
    title: "Cost-Effective",
    desc: "Efficient recruitment without compromising quality.",
  },
  {
    title: "Cultural Compatibility",
    desc: "Workers who easily adapt to diverse environments.",
  },
  {
    title: "Comprehensive Support",
    desc: "End-to-end onboarding, documentation, and visa help.",
  },
];

export default function ServiceDetailPage() {
  const params = useParams();

  const [service, setService] = useState<ServiceType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const serviceData = await getServiceById(Number(params.id));

        if (serviceData) {
          setService(serviceData);
          console.log(serviceData);
        } else {
          setError("Service not found");
        }
      } catch (err) {
        console.error("Error fetching service:", err);
        setError("Failed to load service");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchService();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-white">
        <div className="relative h-64 md:h-96 bg-gray-300 animate-pulse"></div>
        <div className="py-4 px-6 w-11/12 mx-auto">
          <div className="h-8 bg-gray-300 rounded w-3/4 mb-4 animate-pulse"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen w-full bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            {error || "Service not found"}
          </h1>
          <p className="text-gray-600">
            The service you're looking for doesn't exist or couldn't be loaded.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Hero */}
      <div className="relative h-64 md:h-96">
        <img
          src={service.image || "/hero_img.jpg"}
          alt={`${service.heading} Banner`}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Intro */}
      <section className="py-4 px-6 w-11/12 mx-auto grid md:grid-cols-2 items-center">
        <div className=" py-10">
          <h2 className="text-xl md:text-2xl font-bold text-cyan-900 border-l-4 border-lime-500 pl-4 mb-4 capitalize">
            {service.heading} - {service.subheading}
          </h2>
          <p className="text-gray-700 text-lg text-justify">
            At Sadiksha Overseas, we specialize in recruiting top-tier{" "}
            {service.serviceType} professionals who bring a wealth of
            experience, skill, and dedication to your operations. Our commitment
            ensures you get workers who meet the rigorous demands of your
            industry across the Asia Pacific.
          </p>
        </div>
        <div className="flex  justify-center">
          <img
            src={service.image2 || service.image}
            alt={`${service.heading} Workers`}
            width={400}
            height={300}
            className="rounded-md object-cover"
          />
        </div>
      </section>

      {/* Poultry Exclusive part  */}
      {params.id === "50" && (
        <section className="bg-cyan-700 py-12 text-white">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold capitalize">
              Poultry Farm Workers
            </h2>
          </div>
          <div className="flex justify-center px-4">
            <Image
              src="/poultry.jpeg"
              alt="Poultry exclusive Image"
              width={800} // gives intrinsic size
              height={600} // aspect ratio
              className="w-4/5 max-h-80 object-cover rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
            />
          </div>
        </section>
      )}

      {/* Beverage Exclusive part  */}
      {params.id === "78" && (
        <section className="bg-cyan-700 py-12 text-white">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold capitalize">
             Kitchen Assistant
            </h2>
          </div>
          <div className="flex justify-center px-4">
            <Image
              src="/bev.jpeg"
              alt="Poultry exclusive Image"
              width={800} // gives intrinsic size
              height={600} // aspect ratio
              className="w-4/5 max-h-80 object-cover rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
            />
          </div>
        </section>
      )}

        {/* Cleaning Exclusive part  */}
      {params.id === "71" && (
        <section className="bg-cyan-700 py-12 text-white">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold capitalize">
             Office Cleaning
            </h2>
          </div>
          <div className="flex justify-center px-4">
            <Image
              src="/clean.jpeg"
              alt="Poultry exclusive Image"
              width={800} // gives intrinsic size
              height={600} // aspect ratio
              className="w-4/5 max-h object-cover rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
            />
          </div>
        </section>
      )}

      {/* Specializations */}
      <section className="dark-blue-bg w-full py-12">
        <div className="text-center text-white mb-10">
          <h2 className="text-2xl font-semibold capitalize">
            Our Specializations: {service.serviceType} Roles We Provide
          </h2>
        </div>
        <div className="flex justify-center">
          <div className="flex justify-center items-center flex-wrap gap-6 w-11/12 mx-auto px-6">
            {service.specialization &&
              service.specialization.map((spec, idx) => (
                <Card
                  key={idx}
                  className="bg-white relative group p-2 w-[20rem] h-[20rem] text-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-0">
                    <img
                      src={spec.image || service.image}
                      alt={spec.title}
                      className="w-full h-48 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="p-4 text-center">
                      <h3 className="font-bold text-lg">{spec.title}</h3>
                    </div>

                    {/* Hover overlay for description */}
                    <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                      <p className="text-white text-sm">{spec?.subtitle}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Features */}
      {service.feature && service.feature.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-11/12 mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
            <div>
              <h1 className="text-2xl font-bold text-blue-700 border-blue-300 mb-4 capitalize">
                Why Choose Sadiksha Overseas for {service.serviceType} Staffing?
              </h1>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                {service.feature.map((feature, idx) => (
                  <li key={idx} className="capitalize">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <img
              src={service.image3 || service.image}
              alt={`${service.heading} team`}
              width={400}
              height={300}
              className="rounded-md w-[500px] h-[350px]"
            />
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="bg-cyan-700 py-12 text-white">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold capitalize">
            Benefits of Hiring {service.serviceType} Workers
          </h2>
        </div>
        <div className="flex flex-wrap items-center h-auto justify-center gap-5 mx-auto px-4">
          {service.benefit && service.benefit.length > 0
            ? service.benefit.map((benefit, i) => (
                <div
                  key={i}
                  className="bg-white w-[22rem] text-gray-900 text-center max-h-40 rounded-md p-4 shadow-sm"
                >
                  <h3 className="font-bold text-lg capitalize">
                    {benefit.title}
                  </h3>
                  <p className="text-sm mt-2">{benefit.subtitle}</p>
                </div>
              ))
            : fallbackBenefits.map((b, i) => (
                <div
                  key={i}
                  className="bg-white text-gray-900 max-h-40 rounded-md p-4 shadow-sm"
                >
                  <h3 className="font-bold text-lg">{b.title}</h3>
                  <p className="text-sm mt-2">{b.desc}</p>
                </div>
              ))}
        </div>
      </section>
      <ServiceFooter />
    </div>
  );
}
