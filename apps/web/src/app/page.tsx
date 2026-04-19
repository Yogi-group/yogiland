import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import HomeContactUsSection from "@/components/HomeContactUsSection";
import LandingPageAboutUs from "@/components/LandingPageAboutUs";
import LandingPageCustomerCount from "@/components/LandingPageCustomerCount";
import LandingPageWhyChooseUs from "@/components/LandingPageWhyChooseUS";
import Service from "@/components/Service";
import Testimonial from "@/components/Testimonial";
import type { SerializedEditorState } from "lexical";

import { WithContext, HomeAndConstructionBusiness } from "schema-dts";

interface IHomeData {
  heroDescription: string;
  heroImage: { url: string };
  heroTitle1: SerializedEditorState;
  ourMissonDescription: string;
  ourMissonPoints: string[];
  ourSkill: { skill: string; percent: number }[];
  ourVisionDescription: string;
  ourVsionPoints: string[];
  custome: number;
  projectCompleted: number;
  serviceDescription: string;
  whyChooseUsDescription: string;
  WhyChooseUsImage: { url: string };
  aboutUsDescription: string;
  aboutUsImageLeftBottom: {
    url: string;
  };
  aboutUsImageLeftTop: {
    url: string;
  };
  aboutUsImageRight: { url: string };
  clientDetailDescription: string;
  clientDetailTitle: string;
  customerDetailDescription: string;
  customerDetailTitle: string;
  ourMissonTitle: string;
  ourVisionTitle: string;
  heroCallUsNumber: string;
  heroLocation: string;
}

interface ITestimonial {
  docs: {
    name: string;
    testimonial: string;
    desgination: string;
    rating: number;
    image: { url: string };
  }[];
}

interface IFAQ {
  docs: {
    question: string;
    answer: string;
  }[];
}

async function getHomeData(): Promise<IHomeData> {
  try {
    const res = await fetch(`${process.env.URL}/api/globals/landingpage`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("failed to connect to server", res.status);
      return {
        heroDescription: "",
        heroImage: { url: "" },
        heroTitle1: {} as SerializedEditorState,
        ourMissonDescription: "",
        ourMissonPoints: [],
        ourSkill: [],
        ourVisionDescription: "",
        ourVsionPoints: [],
        custome: 0,
        projectCompleted: 0,
        serviceDescription: "",
        whyChooseUsDescription: "",
        WhyChooseUsImage: { url: "" },
        aboutUsDescription: "",
        aboutUsImageLeftBottom: { url: "" },
        aboutUsImageLeftTop: { url: "" },
        aboutUsImageRight: { url: "" },
        clientDetailDescription: "",
        clientDetailTitle: "",
        customerDetailDescription: "",
        customerDetailTitle: "",
        ourMissonTitle: "",
        ourVisionTitle: "",
        heroCallUsNumber: "",
        heroLocation: "",
      };
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return {
      heroDescription: "",
      heroImage: { url: "" },
      heroTitle1: {} as SerializedEditorState,
      ourMissonDescription: "",
      ourMissonPoints: [],
      ourSkill: [],
      ourVisionDescription: "",
      ourVsionPoints: [],
      custome: 0,
      projectCompleted: 0,
      serviceDescription: "",
      whyChooseUsDescription: "",
      WhyChooseUsImage: { url: "" },
      aboutUsDescription: "",
      aboutUsImageLeftBottom: { url: "" },
      aboutUsImageLeftTop: { url: "" },
      aboutUsImageRight: { url: "" },
      clientDetailDescription: "",
      clientDetailTitle: "",
      customerDetailDescription: "",
      customerDetailTitle: "",
      ourMissonTitle: "",
      ourVisionTitle: "",
      heroCallUsNumber: "",
      heroLocation: "",
    };
  }
}

async function getTestimonial(): Promise<ITestimonial> {
  try {
    const res = await fetch(`${process.env.URL}/api/testimonail`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("failed to connect to server", res.status);
      return { docs: [] };
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return { docs: [] };
  }
}

async function getFaq(): Promise<IFAQ> {
  try {
    const res = await fetch(`${process.env.URL}/api/faq`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("failed to connect to server", res.status);
      return { docs: [] };
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return { docs: [] };
  }
}

const jsonLd: WithContext<HomeAndConstructionBusiness> = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Yogi Signatures",
  description:
    "Building your dream home can be challenging, so we've made the process to keep things smooth and simples.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "91 Hampstead Road Manningham SA 5086",
    addressCountry: "Australia",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+ (61) 450906221",
      availableLanguage: ["English", "Nepali"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+ (08) 7078 8882",
      availableLanguage: ["English", "Nepali"],
    },
  ],
  areaServed: ["Australia"],
  url: "https://www.yogisignatures.com",
  email: "build@yogisignature.com",
  foundingDate: "2024",
  slogan: "Yogify Your Life",
  sameAs: [
    " https://www.linkedin.com/company/yogiland-signature",
    "https://www.facebook.com/yogilandsignature",
    "https://www.instagram.com/yogi_land_signature",
    "https://www.tiktok.com/@yogifylife",
  ],
  founder: {
    "@type": "Person",
    name: "",
    jobTitle: "Founder",
  },
};

export default async function Home() {
  const data = await getHomeData();
  const testimonial = await getTestimonial();
  const faq = await getFaq();

  return (
    <div className="space-y-24 overflow-hidden">
      <section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </section>

      <Hero
        heroCallUsNumber={data.heroCallUsNumber}
        heroLocation={data.heroLocation}
        heroDescription={data.heroDescription}
        heroImage={data.heroImage.url}
        heroTitle={data.heroTitle1}
      />

      <Service />

      <HomeContactUsSection
        clientDetailDescription={data.clientDetailDescription}
        clientDetailTitle={data.clientDetailTitle}
      />

      <LandingPageAboutUs
        description={data.aboutUsDescription}
        topPic={data.aboutUsImageLeftTop.url}
      />

      <LandingPageWhyChooseUs
        ourMissonTitle={data.ourMissonTitle}
        ourVisonTitle={data.ourVisionTitle}
        description={data.whyChooseUsDescription}
        image={data.WhyChooseUsImage.url}
        missionDescription={data.ourMissonDescription}
        missonPoints={data.ourMissonPoints}
        ourSkill={data.ourSkill}
        visionPoints={data.ourVsionPoints}
        visonDescription={data.ourVisionDescription}
      />

      <LandingPageCustomerCount
        customerDetailDescription={data.customerDetailDescription}
        customerDetailTitle={data.customerDetailTitle}
        customer={data.custome}
        projectCompleted={data.projectCompleted}
      />

      <div className="pb-12">
        <Testimonial testimonail={testimonial.docs} />
        <FAQ faqData={faq.docs} />
      </div>
    </div>
  );
}