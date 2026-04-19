import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import type { SerializedEditorState } from "lexical";
import * as motion from "motion/react-client";
import Link from "next/link";
function Hero({
  heroTitle,
  heroImage,
  heroLocation,
  heroCallUsNumber,
  heroDescription,
}: {
  heroTitle: SerializedEditorState;
  heroImage: string;
  heroDescription: string;
  heroLocation: string;
  heroCallUsNumber: string;
}) {
  return (
    <div className="xl:h-[785px] bg-white">
      <div className="md:flex w-full h-full">
        <div className="md:w-1/2 flex justify-end items-center ">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.1 }}
            className="lg:w-[679px] m-14 text-black space-y-8"
          >
            <div className=" text-[40px] xl:text-[50px] text-[#444444] font-extrabold leading-tight font-morn ">
              <RichText data={heroTitle} />
            </div>
            <p className="text-[18px] text-[#4B5563] leading-relaxed pr-8">
              {heroDescription}
            </p>
            {/* <Dialog>
              <DialogTrigger className="text-white p-2 px-3  rounded-md bg-[#F97316] h-[52px] text-[18px] hover:bg-orange-400">
                Get Started
              </DialogTrigger>
              <DialogContent className="max-w-[750px]">
                <DialogTitle></DialogTitle>
                <ContactusForm />
              </DialogContent>
            </Dialog> */}
            <div className="flex flex-col lg:flex-row lg:space-x-6 gap-4  lg:space-y-0">
              <Link className="" href={`tel:${heroCallUsNumber}`}>
                <div className="text-white p-2 px-3 w-full xl:w-fit space-x-2  flex justify-center items-center rounded-md bg-[#F97316] h-[52px] text-[18px] hover:bg-orange-400">
                  <MdOutlinePhoneInTalk size={24} />
                  <div>Call Us Now</div>
                </div>
              </Link>
              <Link
                className=""
                target="_blank"
                rel="noreferrer"
                href={`${heroLocation}`}
              >
                <div className="bg-white p-2 px-3 w-full xl:w-fit flex justify-center items-center rounded-md text-[#F97316] h-[52px] border-2 border-[#F97316] text-[18px] hover:bg-[#F97316] hover:text-white">
                  Get Direction
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="md:w-1/2 flex justify-end">
          <Image
            src={`${process.env.URL}${heroImage}`}
            width={1000}
            height={1000}
            alt="Picture of the author"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
