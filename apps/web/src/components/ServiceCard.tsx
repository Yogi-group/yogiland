import Image from "next/image"
import { FaArrowRight } from "react-icons/fa6";

function ServiceCard({
  image,
  serviceName,
  expert,
  // slug,
  // metadata,
}: {
  image: string;
  serviceName: string;
  expert: string;
  // slug: string;
  // metadata: string;
}) {
  return (
    <div className="h-auto w-[366px] shadow-2xl transform transition-transform duration-300 rounded-2xl group hover:bg-[#FFF7ED]">
      <Image
        alt="image"
        src={`${process.env.URL}${image}`}
        height={1000}
        width={1000}
        className="rounded-t-2xl md:h-[220px] object-cover"
      />
      <div className="text-center p-5 space-y-4">
        <div className="text-[23px] md:h-10 pt-1 font-semibold">
          {serviceName}
        </div>
        <p className="text-[16px] text-[#4B5563] h-[84px] font-karla leading-relaxed ">
          {expert}
        </p>
        <div className="text-[18px] flex items-cente gap-x-2 justify-center pt-6">
          <div className=" transition duration-300">Read More</div>
          <div className="pl-0 group-hover:pl-4 transition-all duration-300 flex justify-center items-center">
            <FaArrowRight color="#F97316" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard