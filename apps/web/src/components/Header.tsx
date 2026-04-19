import Image from "next/image";

type IClient = {
  heading: { url: string };
};

async function getCompanyDetail(): Promise<IClient> {
  const response = await fetch(
    `${process.env.URL}/api/globals/company-details`
  );
  return response.json();
}

async function Header({ title }: { route: string; title: string }) {
  const heading = await getCompanyDetail();
  const imageUrl = process.env.NEXT_PUBLIC_URL + heading.heading.url;
  return (
    <div className={`h-32 lg:min-h-[400px] bg-[#F5F5F5] relative`}>
      <div className="h-full w-full hidden lg:flex absolute z-0">
        <Image
          alt="image"
          src={imageUrl}
          width={7680}
          height={1684}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="container mx-auto text-[#444444] font-semibold relative z-20 h-full flex flex-col justify-center pl-16">
        {/* <div className="md:text-xl text-base">{`Home / ${route}`}</div> */}
        <div className="md:text-5xl text-3xl">{title}</div>
      </div>
      <div></div>
    </div>
  );
}

export default Header;
