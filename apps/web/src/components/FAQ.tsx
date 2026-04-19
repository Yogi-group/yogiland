import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import ContactusForm from './ContactusForm'
import Image from 'next/image'

function FAQ({ faqData }: { faqData: { question: string; answer: string }[] }) {
  return (
    <div className="w-full flex flex-col justify-end items-center space-y-12 px-8 lg:px-0 text-[#444444]">
      <div className="flex flex-col space-y-4 px-4 xl:px-0 xl:w-1/2 ">
        <div className="text-center text-[34px] lh:text-[48px] text-[#444444] font-bold">
          FREQUENTLY ASKED QUESTIONS
        </div>
        <div className="text-[20px] text-center">
          Everything you need to know about the services and procedure.
        </div>
        <div>
          <Accordion type="multiple">
            {faqData.map((data, i) => (
              <div key={i}>
                <AccordionItem value={`${i}`}>
                  <AccordionTrigger className="text-[18px] font-semibold hover:no-underline">
                    {data.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[17px]">
                    {data.answer}
                  </AccordionContent>
                </AccordionItem>
              </div>
            ))}
          </Accordion>
        </div>
      </div>
      <div className="bg-[#F9FAFB] container mx-auto flex flex-col justify-center items-center space-y-4 h-[390px]">
        <div>
          <Image alt="faq" src="/Faqimg.png" height={200} width={200} />
        </div>
        <div className="text-[20px] text-center font-bold">
          Still have questions?
        </div>
        <div className="text-[18px] text-center text-[#6B7280]">
          Can’t find the answer you’re looking for? Please chat to our friendly
          team.
        </div>
        <div>
          <Dialog>
            <DialogTrigger className="text-white t p-2 rounded-md bg-[#F97316] h-[52px] text-[18px] px-3    hover:bg-orange-400">
              Book a Consult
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

export default FAQ
