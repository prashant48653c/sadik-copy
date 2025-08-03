import Image from "next/image"
import Welcome from "@/components/landing-page/Welcome"
import Partners from "@/components/landing-page/Partners"
import Footer from "@/components/Footer"
import Service from "@/components/landing-page/Service"
import Hero from "@/components/landing-page/Hero"
import Team from "@/components/landing-page/Team"
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">

     <Hero></Hero>

      <Service></Service>
      <Partners></Partners>

     
      <Welcome></Welcome>
      <Team/>
    </div>
  )
}
