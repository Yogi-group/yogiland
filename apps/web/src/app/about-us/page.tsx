// import ClientCarousel from '@/components/ClientCarousel'
import ContactusForm from "@/components/ContactusForm";
import { BsCheck2Circle } from "react-icons/bs";
import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";

type IAboutUsData = {
  image: { url: string };
  title: string;
  description: string;
  points: { point: string }[];
  signature: { url: string };
  ceo: string;
};

type ICompanyDetail = {
  officeHourDays: string;
  officeHourTime: string;
  address: { location: string }[];
  phone: { number: string }[];
  instagram: string;
  facebook: string;
  twitter: string;
  accociation: { image: { url: string }; name: string }[];
};

// type IClient = {
//   docs: {
//     name: string;
//     rating: number;
//     image: { url: string };
//   }[];
// };

// async function getClientDetail(): Promise<IClient> {
//   try {
//     const res = await fetch(`${process.env.URL}/api/clients`);

//     if (res.status !== 200) {
//       throw new Error("failed to connect to server");
//     } else {
//       return res.json();
//     }
//   } catch (error) {
//     console.error(error);
//     throw error;
//   }
// }

async function getCompanyDetail(): Promise<ICompanyDetail> {
  try {
    const res = await fetch(`${process.env.URL}/api/globals/company-details`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("failed to connect to server", res.status);
      return {
        officeHourDays: "",
        officeHourTime: "",
        address: [],
        phone: [],
        instagram: "",
        facebook: "",
        twitter: "",
        accociation: [],
      };
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return {
      officeHourDays: "",
      officeHourTime: "",
      address: [],
      phone: [],
      instagram: "",
      facebook: "",
      twitter: "",
      accociation: [],
    };
  }
}

async function getAboutUs(): Promise<IAboutUsData> {
  try {
    const res = await fetch(`${process.env.URL}/api/globals/about-us-page`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("failed to connect to server", res.status);
      return {
        image: { url: "" },
        title: "",
        description: "",
        points: [],
        signature: { url: "" },
        ceo: "",
      };
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return {
      image: { url: "" },
      title: "",
      description: "",
      points: [],
      signature: { url: "" },
      ceo: "",
    };
  }
}

async function Page() {
  const data = await getAboutUs();
  const companyData = await getCompanyDetail();
  // const clientDetail = await getClientDetail()

  return (
    <div className="space-y-16 px-4">
      <Header route="About Us" title="About us" />

      <div className="container mx-auto xl:flex px-4 xl-0">
        <motion.div
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0 }}
          viewport={{ once: true }}
          className="xl:w-1/2 flex item-center justify-center"
        >
          {data.image?.url && (
            <Image
              alt="image"
              src={`${process.env.URL}${data.image.url}`}
              height={1000}
              width={1000}
              className="h-auto w-full object-cover rounded-tr-[100px]"
            />
          )}
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="xl:w-1/2 flex items-center justify-center"
        >
          <div className="flex flex-col justify-center space-y-4 xl:w-[566px]">
            <div className="text-[48px] text-[#444444] font-bold font-morn pt-8 xl:pt-0">
              {data.title}
            </div>

            <div className="text-[18px] text-justify text-[#4B5563]">
              {data.description}
            </div>

            <div className="text-[18px] font-semibold">
              {data.points.map((item, i) => (
                <ul key={i} className="text-[18px] pt-2 text-[#4B5563]">
                  <li className="flex items-center space-x-2">
                    <div className="h-full flex justify-center items-center">
                      <BsCheck2Circle color="#F97316" />
                    </div>
                    <div>{item.point}</div>
                  </li>
                </ul>
              ))}
            </div>

            <div className="w-full pt-4 flex space-x-3">
              <div>
                {companyData.accociation.map((item, i) => (
                  <div className="w-auto h-auto" key={i}>
                    {item.image?.url && (
                      <Image
                        alt="association image"
                        src={`${process.env.URL}${item.image.url}`}
                        height={1000}
                        width={1000}
                        className="h-24 w-auto"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* <div className="flex pt-4 justify-between">
              <Image
                alt="image"
                className="w-auto h-24"
                src={`${process.env.URL}${data.signature.url}`}
                height={500}
                width={500}
              />

              <div className="text-[20px] font-bold flex items-center justify-center">
                <div>CEO: {data.ceo}</div>
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>

      <div>
        <div className="bg-[#F8FAFC] py-24 flex justify-center">
          <div className="xl:flex gap-x-16 container mx-auto px-4 xl:px-0">
            <div className="flex flex-col space-y-12 xl:space-y-12 xl:w-1/2 xl:pl-28 pb-8 xl:pb-0 text-[#444444]">
              <div>
                <div className="text-[30px] font-bold pb-5">Contact Us</div>
                <div className="text-[18px]">
                  We’re here to help! Whether you have questions, feedback, or
                  need support, feel free to reach out to us. Our team is
                  dedicated to providing you with the best possible assistance.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div>
                  <div className="text-[#F97316] font-bold">OFFICE HOURS</div>
                  <div>
                    <div>{companyData.officeHourDays}</div>
                    <div>{companyData.officeHourTime}</div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[#F97316] font-bold">GET IN TOUCH</div>
                  {companyData.phone.map((item, i) => (
                    <div key={i}>
                      <Link href={`tel:${item.number}`}>{item.number}</Link>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-[#F97316] font-bold">OUR ADDRESS</div>
                  {companyData.address.map((item, i) => (
                    <div key={i}>
                      <div>{item.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex xl:h-full xl:w-1/2 w-full xl:item-center xl:justify-center shadow-xl">
              <ContactusForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;