import Link from "next/link";
import ServiceCard from "./ServiceCard";
import * as motion from "motion/react-client";

type IService = {
  docs: {
    serviceName: string;
    expert: string;
    metaData: string;
    slug: string;
    image: { url: string };
  }[];
};

async function getServices(): Promise<IService> {
  try {
    const response = await fetch(`${process.env.URL}/api/services`);

    if (!response.ok) {
      console.error("failed to fetch services", response.status);
      return { docs: [] };
    }

    return response.json();
  } catch (e) {
    console.error(e);
    return { docs: [] };
  }
}

async function Service() {
  const serviceData = await getServices();
  const data = serviceData.docs;

  return (
    <div>
      <div className="container mx-auto">
        <div className="flex flex-col items-center py-0 lg:py-14 px-14 space-y-16">
          <div className="xl:h-[116px] xl:w-[1136px] text-center space-y-6">
            <div className="text-[32px] md:text-[48px] text-[#444444] font-morn font-bold">
              OUR SERVICES
            </div>

            <p className="text-[18px] text-[#4B5563] pb-8">
              Just as your own customers, clients or patients trust you
              implicitly to provide them with the best advice and outcome, we
              believe the same should be achieved for your financial health.
            </p>
          </div>
        </div>
        <div className="w-full flex justify-center items-center pt-6">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 px-4 text-[#444444] lg:gap-y-24 xl:gap-y-0 xl:px-0 w-full">
            {data.map((service, index) => (
              <motion.div
                key={index}
                className="w-full flex justify-center"
                whileInView={{ opacity: 1 }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Link className="w-fit" href={`what-we-offer/${service.slug}`}>
                  <ServiceCard
                    expert={service.expert}
                    image={service.image.url}
                    serviceName={service.serviceName}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;