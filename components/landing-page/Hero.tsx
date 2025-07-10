"use client"
import Image from 'next/image'
import { useState, useEffect } from 'react'
import {fetchCarousel}from "@/service/banner.service"
import {getStats,StatsData}from "@/service/stats.service"
const Hero = () => {
  //   const [carousel , setCarousel] = useState("")
  //   const [stats,setStats]=useState<StatsData>()
  //  async function getCarousel(){   
  //      const response= await fetchCarousel();
  //      if(response){
  //       setCarousel(response);
  //      }
  //   }
  //    async function fetchStats(){   
  //      const response= await getStats();
  //      if(response){
  //       setStats(response);
  //      }
  //   }
 
  //   useEffect(() => {
  //   if (typeof window === "undefined") return;
  //     getCarousel();
  //     fetchStats();
  //   }, []);
  //  <div className="light-blue-bg w-full flex items-center justify-center  py-8">
  //         <div className=" w-10/12 ">
  //           <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
  //             <div className="border-r border-[#24C0DD] pr-4">
  //               <h3 className="text-3xl font-bold text-black">{stats?.years}+</h3>
  //               <p className="text-black font-medium">Years</p>
  //             </div>
  //             <div className="border-r border-[#24C0DD] pr-4">

  //               <h3 className="text-3xl font-bold text-black">{stats?.placements}+</h3>
  //               <p className="text-black font-medium">Placements</p>
  //             </div>
  //             <div className="border-r border-[#24C0DD] pr-4">

  //               <h3 className="text-3xl font-bold text-black">{stats?.services}+</h3>
  //               <p className="text-black font-medium">Services</p>
  //             </div>
  //             <div className="border-r border-[#24C0DD] pr-4">

  //               <h3 className="text-3xl font-bold text-black">{stats?.countriesServed}+</h3>
  //               <p className="text-black font-medium">Countries Served</p>
  //             </div>
  //             <div className="border-r border-[#24C0DD] pr-4">

  //               <h3 className="text-3xl font-bold text-black">{stats?.team}+</h3>
  //               <p className="text-black font-medium">Team</p>
  //             </div>
  //             <div >

  //               <h3 className="text-3xl font-bold text-black">{stats?.database}+</h3>
  //               <p className="text-black font-medium">Database</p>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  return (
 <section className="relative ">
        <div className="h-[550px] relative">
          <Image src="/hero_img.jpg" alt="Sadiksha Overseas Team" fill className="object-cover" priority />
        </div>
       <div className="light-blue-bg w-full flex items-center justify-center py-8">
  <div className="w-10/12">
    <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
      <div className="border-r border-[#24C0DD] pr-4">
        <h3 className="text-3xl font-bold text-black">12+</h3>
        <p className="text-black font-medium">Years</p>
      </div>
      <div className="border-r border-[#24C0DD] pr-4">
        <h3 className="text-3xl font-bold text-black">18,000+</h3>
        <p className="text-black font-medium">Placements</p>
      </div>
      <div className="border-r border-[#24C0DD] pr-4">
        <h3 className="text-3xl font-bold text-black">25+</h3>
        <p className="text-black font-medium">Services</p>
      </div>
      <div className="border-r border-[#24C0DD] pr-4">
        <h3 className="text-3xl font-bold text-black">14+</h3>
        <p className="text-black font-medium">Countries Served</p>
      </div>
      <div className="border-r border-[#24C0DD] pr-4">
        <h3 className="text-3xl font-bold text-black">60+</h3>
        <p className="text-black font-medium">Team</p>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-black">1,50,000+</h3>
        <p className="text-black font-medium">Database</p>
      </div>
    </div>
  </div>
</div>

       
      </section>  )
}

export default Hero