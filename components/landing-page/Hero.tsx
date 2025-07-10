"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Counter = ({ target, duration = 2000 }:any) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = typeof target === 'string' ? parseInt(target.replace(/[,+]/g, '')) : target;
    const stepTime = Math.max(Math.floor(duration / end), 20);

    const counter = setInterval(() => {
      start += Math.ceil(end / (duration / stepTime));
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(counter);
  }, [target, duration]);

  // Format number with commas
  const formatNumber = (num:any) =>
    num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return <span>{formatNumber(count)}</span>;
};

const Hero = () => {
  return (
    <section className="relative">
      <div className="h-[550px] relative">
        <Image src="/hero_img.jpg" alt="Sadiksha Overseas Team" fill className="object-cover" priority />
      </div>

      <div className="light-blue-bg w-full flex items-center justify-center py-8">
        <div className="w-10/12">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-3xl font-bold text-black"><Counter target={12} />+</h3>
              <p className="text-black font-medium">Years</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-3xl font-bold text-black"><Counter target={18000} />+</h3>
              <p className="text-black font-medium">Placements</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-3xl font-bold text-black"><Counter target={25} />+</h3>
              <p className="text-black font-medium">Services</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-3xl font-bold text-black"><Counter target={14} />+</h3>
              <p className="text-black font-medium">Countries Served</p>
            </div>
            <div className="border-r border-[#24C0DD] pr-4">
              <h3 className="text-3xl font-bold text-black"><Counter target={60} />+</h3>
              <p className="text-black font-medium">Team</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-black"><Counter target={150000} />+</h3>
              <p className="text-black font-medium">Database</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;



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