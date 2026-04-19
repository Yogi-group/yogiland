export default async function LandingPageCustomerCount({
  projectCompleted,
  customer,

  customerDetailDescription,
  customerDetailTitle,
}: {
  projectCompleted: number;
  customer: number;

  customerDetailDescription: string;
  customerDetailTitle: string;
}) {
  return (
    <div>
      <div className="bg-[#EFF6FF] pb-28 text-[#444444] xl:h-[480px] flex flex-col items-center justify-center space-y-12 xl:space-y-8 py-10 xl:py-0">
        <div className="flex flex-col items-center justify-center space-y-10 xl:space-y-4 px-4 xl:px-0">
          <div>
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="56" height="56" rx="28" fill="#F4EBFF" />
              <path
                d="M29.1667 16.3333L17.5 30.3333H28L26.8333 39.6666L38.5 25.6666H28L29.1667 16.3333Z"
                stroke="#F97316"
                strokeWidth="2.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="text-[30px] text-center font-bold font-morn">
            {customerDetailTitle}
          </div>
          <p className="text-[20px] text-center text-gray-500">
            {customerDetailDescription}
          </p>
        </div>
        <div className="flex justify-between w-full xl:w-2/5 md:w-1/2 px-8 md:px-0">
          <div className="text-center font-bold">
            <div className="text-[40px] xl:text-[60px] text-[#F97316] font-morn">
              {projectCompleted}+
            </div>
            <div>Project Completed</div>
          </div>
          <div className="text-center font-bold">
            <div className="text-[40px] xl:text-[60px] text-[#F97316] font-morn">
              {customer}+
            </div>
            <div>Customer</div>
          </div>
        </div>
      </div>
    </div>
  );
}
