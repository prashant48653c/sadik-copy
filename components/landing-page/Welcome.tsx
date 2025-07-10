import Image from 'next/image';

const Welcome = () => {
  return (
    <section className="py-16 w-full flex flex-col items-center justify-center">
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

            <div className="space-y-6 text-gray-600 leading-relaxed text-justify">
              <p>
                Sadiksha Overseas Pvt. Ltd. is Nepal’s trusted partner in ethical and efficient international recruitment.
                With a strong vision to empower Nepali talent globally, we specialize in connecting skilled and aspiring
                professionals with reputable employers across the Middle East, Asia, and beyond.
              </p>

              <p>
                Rooted in integrity, respect, and compliance, Sadiksha Overseas offers end-to-end recruitment solutions
                in key sectors including hospitality, construction, healthcare, F&B, and service industries. Our approach
                ensures zero exploitation, high retention, and long-term partnerships—benefiting both clients and
                candidates alike.
              </p>

              <p>
                At Sadiksha, we don’t just fill vacancies—we build careers and transform lives. Every placement we make is
                a promise of transparency, quality, and accountability, guided by international labor standards and local
                legal frameworks.
              </p>

              <p>
                Whether you’re a global employer seeking dependable manpower or a Nepali jobseeker ready to pursue your
                dream abroad, Sadiksha Overseas stands as your reliable bridge to a brighter, borderless future.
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
  );
};

export default Welcome;
