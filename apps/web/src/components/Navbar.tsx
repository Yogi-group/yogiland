import NavBarClient from "./NavBarClient";

type IService = {
  docs: {
    serviceName: string;
    slug: string;
  }[];
};

async function getHomeData(): Promise<IService> {
  try {
    const res = await fetch(`${process.env.URL}/api/services`);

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

export default async function Navbar() {
  const data = await getHomeData();

  return (
    <div className="w-full text-[#444444]">
      <NavBarClient service={data.docs} />
    </div>
  );
}