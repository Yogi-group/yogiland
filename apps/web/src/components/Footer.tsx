import { HiOutlineLocationMarker } from "react-icons/hi";
import {
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoTiktok,
  IoMailOutline,
} from "react-icons/io5";
import { MdLocalPhone } from "react-icons/md";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa6";
import Image from "next/image";

type IService = {
  docs: {
    serviceName: string;
    slug: string;
  }[];
};

type ICompanyDetails = {
  address: { location: string }[];
  instagram: string;
  facebook: string;
  twitter: string;
  tiktok: string;
  linkedin: string;
  email: string;
  footerDescription: string;
  footerTitle: string;
  footerLogo: { url: string };
  phone: { number: string }[];
  accociation: { image: { url: string }; name: string }[];
};

async function getService(): Promise<IService> {
  try {
    const response = await fetch(`${process.env.URL}/api/services`);

    if (!response.ok) {
      console.error("failed to connect to server", response.status);
      return { docs: [] };
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return { docs: [] };
  }
}

async function getCompanyDetail(): Promise<ICompanyDetails> {
  try {
    const response = await fetch(
      `${process.env.URL}/api/globals/company-details`
    );

    if (!response.ok) {
      console.error("failed to connect to server", response.status);
      return {
        address: [],
        instagram: "",
        facebook: "",
        twitter: "",
        tiktok: "",
        linkedin: "",
        email: "",
        footerDescription: "",
        footerTitle: "",
        footerLogo: { url: "" },
        phone: [],
        accociation: [],
      };
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return {
      address: [],
      instagram: "",
      facebook: "",
      twitter: "",
      tiktok: "",
      linkedin: "",
      email: "",
      footerDescription: "",
      footerTitle: "",
      footerLogo: { url: "" },
      phone: [],
      accociation: [],
    };
  }
}

async function Footer() {
  const services = await getService();
  const companyDetails = await getCompanyDetail();

  return (
    <div className="xl:h-[500px] bg-[#222222] flex items-center p-4 xl:p-0 text-white px-16">
      <div className="grid container mx-auto xl:grid-cols-4 gap-x-20 space-y-11 xl:space-y-0">
        <div className="col-span-3 xl:col-span-1 xl:w-full space-y-4">
          <div>
            <div className="flex justify-center">
              {companyDetails.footerLogo?.url && (
                <Image
                  alt="logo"
                  src={`${process.env.URL}${companyDetails.footerLogo.url}`}
                  width={500}
                  height={500}
                  className="w-36 h-36 object-cover"
                />
              )}
            </div>
          </div>

          <div className="text-[20px] text-center">
            {companyDetails.footerTitle}
          </div>
          <div className="text-[16px] text-center">
            {companyDetails.footerDescription}
          </div>

          <div className="w-full flex justify-center">
            <ul className="space-x-2 xl:space-x-5 flex">
              {companyDetails.facebook && (
                <a
                  href={companyDetails.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-black bg-white p-2 rounded-full"
                >
                  <FaFacebookF size={16} />
                </a>
              )}
              {companyDetails.instagram && (
                <a
                  href={companyDetails.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-black bg-white p-2 rounded-full"
                >
                  <IoLogoInstagram size={16} />
                </a>
              )}
              {companyDetails.linkedin && (
                <a
                  href={companyDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-black bg-white p-2 rounded-full"
                >
                  <IoLogoLinkedin size={16} />
                </a>
              )}
              {companyDetails.tiktok && (
                <a
                  href={companyDetails.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="text-black bg-white p-2 rounded-full"
                >
                  <IoLogoTiktok size={16} />
                </a>
              )}
            </ul>
          </div>
        </div>

        <div className="xl:flex col-span-3 justify-around space-y-11 xl:space-y-11 xl:pt-14">
          <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 xl:pt-16 sm:w-full justify-between md:w-auto xl:space-x-44">
            <div className="space-y-3 xl:h-full flex flex-col">
              <div className="font-bold">Quick Link</div>
              <ul className="flex flex-col space-y-2">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about-us">About Us</Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 xl:h-full flex flex-col">
              <div className="font-bold">Services</div>
              <ul className="flex flex-col space-y-2">
                {services.docs.map((data, i) => (
                  <li key={i}>
                    <Link href={`/what-we-offer/${data.slug}`}>
                      {data.serviceName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col xl:pt-4">
            <div className="space-y-3">
              <div className="font-bold">Contact us</div>

              {companyDetails.address?.[0]?.location && (
                <div className="flex space-x-2">
                  <div className="h-full flex items-center mt-[3px]">
                    <HiOutlineLocationMarker
                      size={30}
                      stroke="black"
                      className="bg-white rounded-full p-1"
                    />
                  </div>
                  <div className="pt-[4px]">
                    {companyDetails.address[0].location}
                  </div>
                </div>
              )}

              {companyDetails.email && (
                <div className="flex space-x-2">
                  <div className="h-full flex items-center mt-[3px]">
                    <IoMailOutline
                      size={30}
                      stroke="black"
                      className="bg-white rounded-full p-[5px]"
                    />
                  </div>
                  <Link
                    href={`mailto:${companyDetails.email}`}
                    className="pt-[4px]"
                  >
                    {companyDetails.email}
                  </Link>
                </div>
              )}

              {companyDetails.phone?.length > 0 && (
                <div className="flex space-x-2">
                  <div className="h-full flex items-center mt-[3px]">
                    <MdLocalPhone
                      size={30}
                      stroke="black"
                      className="bg-white rounded-full text-black p-[5px]"
                    />
                  </div>
                  <div className="pt-[4px] flex flex-col">
                    {companyDetails.phone.map((data, i) => (
                      <Link href={`tel:${data.number}`} key={i}>
                        {data.number}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="w-full mt-4 flex space-x-3 pt-12">
              <div className="h-full flex items-center font-semibold">
                Member of:
              </div>
              <div>
                {companyDetails.accociation.map((data, i) => (
                  <div className="w-12 h-auto" key={i}>
                    {data.image?.url && (
                      <Image
                        alt="association image"
                        src={`${process.env.URL}${data.image.url}`}
                        height={1000}
                        width={1000}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;