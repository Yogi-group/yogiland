'use client'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

export default function ServiceTestimonail({
  testimonial,
}: {
  testimonial: {
    name: string
    image: { url: string }
    testimonial: string
    designation: string
    rating: number
  }[]
}) {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, startIndex: 0, align: 'start' },
    [Autoplay({ playOnInit: true, delay: 3000 })]
  )

  return (
    <div className="flex flex-col items-center gap-y-16 xl:h-[543px] container mx-auto px-4 xl:px-0">
      <div className="text-[30px] font-bold">Don’t just take our words</div>

      {/* carousel */}

      <div className="flex-[0_0_100%]">
        <div className="overflow-hidden " ref={emblaRef}>
          <div className="flex space-x-8">
            {testimonial?.map((data, i) => (
              <div
                key={i}
                className="flex-[0_0_100%]  xl:flex-[0_0_50%] h-full"
              >
                <div className="xl:flex xl:gap-x-8 ">
                  <div className="pb-4 xl:pb-0">
                    <Image
                      alt="pic"
                      height={500}
                      width={500}
                      src={`${process.env.NEXT_PUBLIC_URL}${data.image.url}`}
                      className=" w-[239px] h-[239px] rounded-2xl"
                    />
                  </div>
                  <div className="w-auto xl:w-[346px] flex flex-col justify-evenly space-y-4 lg:space-y-0">
                    <div className="flex gap-x-2">
                      {[...Array(data.rating)].map((_, i) => (
                        <div key={i}>
                          <svg
                            width="20"
                            height="19"
                            viewBox="0 0 20 19"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            color="#fb923c"
                          >
                            <path
                              d="M10.7299 0.689394L13.4276 6.17355L19.458 7.05318C19.5346 7.06456 19.6064 7.09709 19.6655 7.14709C19.7245 7.19709 19.7684 7.26258 19.7923 7.3362C19.8161 7.40981 19.8189 7.48862 19.8004 7.56374C19.7819 7.63887 19.7427 7.70733 19.6874 7.76141L15.3246 12.0293L16.3547 18.0568C16.3679 18.133 16.3596 18.2114 16.3306 18.2831C16.3016 18.3548 16.2531 18.417 16.1906 18.4625C16.128 18.508 16.054 18.5351 15.9769 18.5407C15.8997 18.5463 15.8226 18.5302 15.7541 18.4942L10.36 15.6489L4.96586 18.495C4.89746 18.5312 4.8203 18.5474 4.74313 18.5419C4.66597 18.5364 4.5919 18.5093 4.52934 18.4638C4.46679 18.4183 4.41826 18.3561 4.38926 18.2844C4.36026 18.2127 4.35197 18.1343 4.36532 18.0581L5.3954 12.0293L1.03134 7.76141C0.976003 7.70733 0.936868 7.63887 0.91834 7.56374C0.899812 7.48862 0.902626 7.40981 0.926466 7.3362C0.950305 7.26258 0.994224 7.19709 1.05328 7.14709C1.11233 7.09709 1.18416 7.06456 1.2607 7.05318L7.29113 6.17355L9.99005 0.689394C10.0237 0.619898 10.0763 0.561289 10.1417 0.520279C10.2071 0.47927 10.2828 0.45752 10.36 0.45752C10.4372 0.45752 10.5129 0.47927 10.5783 0.520279C10.6437 0.561289 10.6963 0.619898 10.7299 0.689394Z"
                              fill="#fb923c"
                            />
                          </svg>
                        </div>
                      ))}
                    </div>
                    <p className="w-auto">{data.testimonial}</p>
                    <div className="flex xl:gap-x-4">
                      <div className="font-bold">{data.name}</div>
                      {/* <div>{data.desgination}</div> */}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
