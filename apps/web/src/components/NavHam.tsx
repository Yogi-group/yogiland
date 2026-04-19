'use client'
import { GiHamburgerMenu } from 'react-icons/gi'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import {
  Sheet,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetContent,
} from '@/components/ui/sheet'
import Link from 'next/link'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog'
import ContactusForm from './ContactusForm'

// Adjust the path as necessary

export default function NavHam({
  service,
}: {
  service: { serviceName: string; slug: string }[]
}) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const toggleSheet = () => setIsOpen(!isOpen)

  useEffect(() => {
    // Close the sheet whenever the route changes
    setIsOpen(false)
  }, [pathname])
  return (
    <div>
      {/* Sheet Component */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        {/* Trigger Button */}
        <button onClick={toggleSheet} className="text-lg p-2">
          <GiHamburgerMenu size={24} />
        </button>

        {/* Sheet Content */}
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="flex border-b-2 gap-x-2 border-[#D4D4D4] w-full pb-4 justify-center mt-10 font-medium text-[28px]">
              {/* <div>Welcome,</div>
              <div className="text-[#F97316] text-left">Hello Home Care</div> */}
              Menu
            </SheetTitle>
            <SheetDescription></SheetDescription>
          </SheetHeader>

          {/* Navbar Content */}
          <div className="mt-1">
            <ul className="items-center space-y-4 w-full flex flex-col justify-center mt-16 text-[18px] text-[#0F172A]">
              <li className="hover:font-semibold hover:text-blue-700">
                <Link
                  href={"/"}
                  className={
                    pathname === "/" ? "text-[#F97316] font-medium" : ""
                  }
                >
                  Home
                </Link>
              </li>
              <li className="hover:font-semibold hover:text-blue-700">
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
                <div className="focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                  <li
                    className={
                      pathname === "/what-we-offer/*"
                        ? "text-[#F97316] font-medium"
                        : ""
                    }
                  >
                    What we Offer
                  </li>
                </div>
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
              <li>
                <Dialog>
                  <DialogTrigger className="text-white p-2 rounded-md bg-[#F97316] h-[52px] text-[18px] px-3 hover:bg-orange-400">
                    Book a Consult
                  </DialogTrigger>
                  <DialogContent className="max-w-[750px]">
                    <DialogTitle></DialogTitle>
                    <ContactusForm />
                  </DialogContent>
                </Dialog>
              </li>
            </ul>
          </div>

          <div>{/* <NavbarButtonClinet /> */}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
