import Image from "next/image";
import CustomButton from "./CustomButton";
import * as motion from "motion/react-client";

function LandingPageAboutUs({
  description,
  // botPic,
  // leftPic,
  topPic,
}: {
  description: string;
  // botPic: string;
  // leftPic: string;
  topPic: string;
}) {
  return (
    <div className="text-black bg-white px-8 md:px-0">
      <div className="container mx-auto md:flex md:pl-8 ">
        <div className="text-[32px] text-center md:hidden lg:text-[48px] text-[#444444] font-bold font-morn pb-5">
          ABOUT US
        </div>
        <motion.div
          whileInView={{ opacity: 1 }} // Triggers the animation when the element is in view
          initial={{ opacity: 0 }} // Initial state when not in view
          transition={{ duration: 0.6, delay: 0 }} // Delay for staggered animation
          viewport={{ once: true }}
          className="flex lg:gap-x-5 md:w-1/2"
        >
          {/* <div className="space-y-5 w-full h-auto xl:w-1/2"> */}
          <Image
            alt="about us image"
            height={1000}
            width={1000}
            src={`${process.env.URL}${topPic}`}
            className="xl:w-[675px] xl:h-[572px] w-full object-cover rounded-tr-[100px]  "
          />
          {/* <Image
              alt="about us image"
              height={1000}
              width={1000}
              src={`${process.env.URL}${botPic}`}
              className="md:w-full md:h-auto w-full rounded-xl object-cover"
            />
          </div>
          <div className="hidden xl:flex xl:w-1/2">
            <Image
              alt="about us image"
              height={330}
              width={330}
              src={`${process.env.URL}${leftPic}`}
              className="w-full h-auto  rounded-xl object-cover"
            /> */}
          {/* </div> */}
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1 }} // Triggers the animation when the element is in view
          initial={{ opacity: 0 }} // Initial state when not in view
          transition={{ duration: 0.6, delay: 0.5 }} // Delay for staggered animation
          viewport={{ once: true }}
          className="md:w-1/2 flex items-center justify-center"
        >
          <div className="md:px-12 space-y-6">
            <div className="text-[40px] lg:text-[48px] hidden md:block text-[#444444] font-bold font-morn">
              ABOUT US
            </div>
            <p className="text-[18px] text-justify leading-normal text-[#4B5563] ">
              {description}
            </p>
            <div className="flex justify-center lg:justify-start">
              <CustomButton link="about-us" text="More About Us" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default LandingPageAboutUs;
