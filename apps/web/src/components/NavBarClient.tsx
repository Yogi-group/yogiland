'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import ContactusForm from './ContactusForm'
import Image from 'next/image'
import NavHam from './NavHam'

export default function NavBarClient({
  service,
}: {
  service: { serviceName: string; slug: string }[]
}) {
  const pathname = usePathname()

  return (
    <div className=" h-[80px] bg-white">
      {/* Desktop Navigation */}
      <div className="hidden container mx-auto xl:flex relative justify-between items-center h-full">
        {/* Logo */}
        <Link href={"/"}>
          <Image
            src="/logo.png"
            alt="logo"
            height={68}
            width={185}
            // className="scale-125"
          />
        </Link>

        <div className="w-auto  h-full flex justify-center items-center">
          {/* Navigation Links */}
          <ul className="flex justify-center items-center space-x-8 font-semibold text-xl ">
            <li>
              <Link
                href={"/"}
                className={pathname === "/" ? "text-[#F97316] font-medium" : ""}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href={"/about-us"}
                className={
                  pathname === "/about-us" ? "text-[#F97316] font-medium" : ""
                }
              >
                About us
              </Link>
            </li>

            <div className="relative group">
              <button className="focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                <li
                  className={
                    pathname.startsWith("/what-we-offer/")
                      ? "text-[#F97316] font-medium"
                      : ""
                  }
                >
                  What we Offer
                </li>
              </button>
              <div className="absolute z-50 left-[-40px] hidden w-64 bg-white rounded-md shadow-lg group-hover:block">
                <div className="py-4 space-y-4">
                  {service?.map((data, i) => (
                    <Link
                      key={i}
                      href={`/what-we-offer/${data.slug}`}
                      className=" block px-4 py-2 text-[18px] text-gray-700 hover:bg-gray-100"
                    >
                      {data.serviceName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Dialog>
              <DialogTrigger className="text-white font-normal rounded-md bg-[#F97316] h-[52px] text-xl px-3 p-2 hover:bg-orange-400">
                Book a Consult
              </DialogTrigger>
              <DialogContent className="md:max-w-[750px] flex justify-center items-center">
                <DialogTitle></DialogTitle>
                <ContactusForm />
              </DialogContent>
            </Dialog>
          </ul>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="xl:hidden flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold ">
          <Link
            href={"/"}
            className="w-auto font-bold  flex h-full justify-center items-end"
          >
            <Image
              src="/logo.png"
              alt="logo"
              height={140}
              width={140}
              // className="scale-125"
            />
          </Link>
        </div>

        {/* Hamburger Menu Button */}
        <NavHam service={service} />
      </div>
    </div>
  );
}
