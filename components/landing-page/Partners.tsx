import Image from 'next/image'
const Partners = () => {
  return (
     <section className="py-16 w-full flex flex-col items-center justify-center bg-gray-50">
      <div className="container mx-auto w-10/12">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our <span className="text-blue-800">Partners</span>
        </h2>
    
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-8">
          {["Fairmont", "Four Seasons", "Caesars", "Centara", "JW Marriott", "Marsa Malaz"].map((partner, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg  h-24"
            >
              <Image
                src={`/logo${index + 1}.jpg`}
                alt={`${partner} logo`}
                width={100}
                height={50}
                className="w-full h-full"
              />
            </div>
          ))}
        </div>
    
        {/* Pagination dots */}
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
        </div>
      </div>
         </section>
  )
}

export default Partners