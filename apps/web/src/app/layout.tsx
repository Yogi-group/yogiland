import type { Metadata } from 'next'
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";

// const workSans = Work_Sans({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });
// const poppin = Poppins({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });
const morn = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
export const metadata: Metadata = {
  title: "Yogi Signature",
  description:
    "We focus on building homes that are not only beautiful but also functional and sustainable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` ${morn.className} antialiased relative`}>

        <div className="fixed w-full z-50 top-0 ">
          <Navbar />
        </div>
        <div className="pt-20">{children}</div>
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
