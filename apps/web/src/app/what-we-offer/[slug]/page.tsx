import FAQ from "@/components/FAQ";
import Header from "@/components/Header";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import * as motion from "motion/react-client";
import type { SerializedEditorState } from "lexical";

type IServiceData = {
  docs: {
    serviceName: string;
    metaData: string;
    slug: string;
    topSectionImage: { url: string };
    topSectionSubheading: string;
    topSectionDescription: SerializedEditorState;
    midSectionImage: { url: string };
    midSecionSubheading: string;
    midSecionDescription: SerializedEditorState;
    botSectionImage: { url: string };
    botSectionSubheading: string;
    botSectionDescription: SerializedEditorState;
    faq: {
      question: string;
      answer: string;
    }[];
  }[];
};

async function fetchData(slug: string): Promise<IServiceData> {
  try {
    const response = await fetch(
      `${process.env.URL}/api/services?where[slug][equals]=${slug}`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch data", response.status);
      return { docs: [] };
    }

    return response.json();
  } catch (err) {
    console.error(err);
    return { docs: [] };
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const singleService = await fetchData(slug);

  if (!singleService.docs.length) {
    return {
      title: "Not Found",
      description: "The page you are looking for is not found",
    };
  }

  return {
    title: singleService.docs[0].serviceName,
    description: singleService.docs[0].metaData,
    alternates: {
      canonical: `/what-we-offer/${singleService.docs[0].slug}`,
    },
  };
}

async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchData(slug);

  if (!data.docs.length) {
    return (
      <div className="w-full text-[#444444]">
        <Header route="What We Offer" title="Service not found" />
        <div className="container mx-auto px-4 py-20">
          Service not found.
        </div>
      </div>
    );
  }

  const service = data.docs[0];

  return (
    <div className="w-full text-[#444444]">
      <Header route="What We Offer" title={service.serviceName} />

      <div className="lg:px-8 xl:px-0">
        <div className="xl:px-0 xl:py-0 bg-white flex items-center justify-center xl:h-[690px] container mx-auto px-10 lg:px-0">
          <div className="xl:flex h-full">
            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="xl:w-1/2 xl:py-20 p-4 pt-12"
            >
              {service.topSectionImage?.url && (
                <Image
                  alt="image"
                  src={`${process.env.URL}${service.topSectionImage.url}`}
                  height={1000}
                  width={1000}
                  className="w-full h-full object-cover rounded-tr-[100px]"
                />
              )}
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="xl:w-1/2 flex flex-col px-4 xl:px-24 space-y-6 py-4 xl:py-0"
            >
              <div className="xl:pt-16 text-[34px] lg:text-[48px] font-bold">
                {service.topSectionSubheading}
              </div>

              <div className="text-[18px] text-[#4B5563]">
                <RichText data={service.topSectionDescription} />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="xl:h-[700px] px-4 xl:px-0 py-6 bg-[#FFF7ED] flex items-center justify-center">
          <div className="container mx-auto flex flex-col-reverse xl:flex-row xl:space-x-16 px-8 py-8">
            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="xl:w-1/2 flex flex-col space-y-4"
            >
              <div className="text-[34px] lg:text-[48px] font-bold">
                {service.midSecionSubheading}
              </div>

              <div className="text-[18px] text-[#4B5563]">
                <RichText data={service.midSecionDescription} />
              </div>
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="xl:w-1/2"
            >
              {service.midSectionImage?.url && (
                <Image
                  alt="image"
                  src={`${process.env.URL}${service.midSectionImage.url}`}
                  height={1000}
                  width={1000}
                  className="xl:w-[740px] xl:h-[540px] object-cover rounded-tl-[100px]"
                />
              )}
            </motion.div>
          </div>
        </div>

        <div className="xl:h-[700px] px-4 xl:px-0 py-6 bg-[#EFF6FF] flex items-center justify-center">
          <div className="container mx-auto flex flex-col xl:flex-row xl:space-x-16 px-8 py-8">
            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="xl:w-1/2"
            >
              {service.botSectionImage?.url && (
                <Image
                  alt="image"
                  src={`${process.env.URL}${service.botSectionImage.url}`}
                  height={1000}
                  width={1000}
                  className="xl:w-[740px] xl:h-[540px] object-cover rounded-tr-[100px]"
                />
              )}
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="xl:w-1/2 flex flex-col space-y-4"
            >
              <div className="text-[34px] lg:text-[48px] font-bold">
                {service.botSectionSubheading}
              </div>

              <div className="text-[18px] text-[#4B5563]">
                <RichText data={service.botSectionDescription} />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex justify-center py-11">
          <FAQ faqData={service.faq} />
        </div>
      </div>
    </div>
  );
}

export default Page;