import Image from 'next/image'
const Welcome = () => {
  return (
    <section className="py-16 w-full flex flex-col items-center justify-center ">
        <div className="container mx-auto w-10/12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-center relative inline-block">
      Welcome To{" "}
      <span className="relative inline-block text-blue-600 z-10">
        Sadiksha Overseas
        <svg
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-[-1]"
          width="220"
          height="24"
          viewBox="0 0 220 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 18 C60 28, 160 5, 218 16"
            stroke="#2563EB" 
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Vira International founded in 1991, are a Government of India, Ministry of External Affairs
                  regist050001:2015Certified company focused primarily onInternational recruitment and training within
                  the hospitality industry. Since our inception in 1991 we have assisted our clients with recruitment of
                  qualified and experienced hotel, catering and restaurant staff and workers, with over 3 decades of
                  recruitment experience we have had the privilege to work with some of the very best luxury hotel
                  chains, leading quick service restaurants and fast food restaurants and the world's largest Catering &
                  Facility Management companies
                </p>

                <p>
                  Vira International founded in 1991, are a Government of India, Ministry of External Affairs
                  regist050001:2015Certified company focused primarily onInternational recruitment and training within
                  the hospitality industry. Since our inception in 1991 we have assisted our clients with recruitment of
                  qualified and experienced hotel, catering and restaurant staff and workers, with over 3 decades of
                  recruitment experience we have had the privilege to work with some of the very best luxury hotel
                  chains, leading quick service restaurants and fast food restaurants and the world's largest Catering &
                  Facility Management companies
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <Image
                src="/welcomeimage.jpg"
                alt="Worker in safety gear"
                width={300}
                height={300}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
  )
}

export default Welcome