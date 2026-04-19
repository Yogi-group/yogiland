type IService = {
  docs: {
    image: { url: string };
    serviceName: string;
    slug: string;
    metaData: string;
    updatedAt: string;
  }[];
};

export default async function sitemap() {
  const baseUrl = "https://yogisignature.com";

  async function getServices(): Promise<IService> {
    try {
      const res = await fetch(`${process.env.URL}/api/services`, {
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

  const posts = await getServices();

  const postUrls =
    posts.docs.map((post) => ({
      url: `${baseUrl}/what-we-offer/${post.slug}`,
      lastModified: post.updatedAt,
    })) ?? [];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
    },
    ...postUrls,
  ];
}