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
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ContactusForm from "./ContactusForm";

export default function HomeContactUsSection({
  clientDetailDescription,
  clientDetailTitle,
}: {
  clientDetailDescription: string;
  clientDetailTitle: string;
}) {
  //   const clientDetail = await getClientDetail();
  return (
    <div>
      <div className=" space-y-6 xl:space-y-0 py-8 xl:py-24 text-[#444444] bg-[#FFF7ED] pb-16 flex flex-col items-center justify-center text-center px-4 xl:px-0">
        <div className="flex w-full pb-8">
          {/* <ClientCarousel clientdata={clientDetail.docs} /> */}
        </div>
        <div className="space-y-8 xl:space-y-4">
          <div className="text-[30px] font-morn font-semibold">
            {clientDetailTitle}
          </div>
          <p className="text-[20px] text-gray-500 font-morn">
            {clientDetailDescription}
          </p>
          <Dialog>
            <DialogTrigger className="text-white p-2 px-3 rounded-md bg-[#F97316] h-[52px] text-[18px] hover:bg-orange-400">
              CONTACT US
            </DialogTrigger>
            <DialogContent className="max-w-[750px]">
              <DialogTitle></DialogTitle>
              <ContactusForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
