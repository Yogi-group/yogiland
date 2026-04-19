import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as motion from "motion/react-client";

function LandingPageWhyChooseUs({
  description,
  image,
  visonDescription,
  visionPoints,
  missionDescription,
  missonPoints,
  ourSkill,
  ourMissonTitle,
  ourVisonTitle,
}: {
  description: string;
  ourMissonTitle: string;
  ourVisonTitle: string;
  image: string;
  visonDescription: string;
  visionPoints: string[];
  missionDescription: string;
  missonPoints: string[];
  ourSkill: {
    skill: string;
    percent: number;
  }[];
}) {
  return (
    <div className="text-black bg-white pb-9">
      <div className="container mx-auto xl:flex xl:gap-x-28 px-8 xl:px-0 ">
        <motion.div
          whileInView={{ opacity: 1 }} // Triggers the animation when the element is in view
          initial={{ opacity: 0 }} // Initial state when not in view
          transition={{ duration: 0.6, delay: 0 }} // Delay for staggered animation
          viewport={{ once: true }}
          className="xl:w-1/2 lg:flex lg:flex-col items-center justify-center "
        >
          <div className="lg:h-[500px] xl:w-[567px] space-y-3">
            <div className="space-y-4">
              <div className=" text-[32px] xl:text-[48px] text-[#444444] text-center lg:text-start font-bold font-morn">
                WHY CHOOSE US?
              </div>
              <p className="text-[18px] text-justify leading-normal text-[#4B5563]">
                {description}
              </p>
            </div>
            <div className="xl:w-full xl:py-6">
              <Tabs defaultValue="skill" className="w-full h-full">
                <TabsList className="w-full mt-6 justify-start gap-x-3 xl:gap-x-8 bg-transparent">
                  <TabsTrigger
                    className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white text-[14px] text-black border border-[#F97316] py-3 px-4"
                    value="skill"
                  >
                    Our Skill
                  </TabsTrigger>
                  <TabsTrigger
                    className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white text-[14px] text-black border border-[#F97316] py-3 px-4"
                    value="misson"
                  >
                    Our Misson
                  </TabsTrigger>
                  <TabsTrigger
                    className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white text-[14px] text-black border border-[#F97316] py-3 px-4"
                    value="vision"
                  >
                    Our Vision
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="skill" className="py-12">
                  <div className="space-y-6">
                    {ourSkill.map((data, i) => (
                      <div className="space-y-4" key={i}>
                        <div className="flex justify-between">
                          <div className="font-medium text-[18px]">
                            {data.skill}
                          </div>
                          <div className="font-medium text-[18px]">
                            {data.percent}
                          </div>
                        </div>
                        <div>
                          <Progress
                            className="bg-[#B2B2B2] h-2"
                            value={data.percent}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent className="py-8" value="misson">
                  <div className="space-y-4">
                    <div className="text-[18px] font-semibold">
                      {ourMissonTitle}
                    </div>
                    <p className="text-[18px] text-gray-500 text-justify">
                      {missionDescription}
                    </p>
                    <div>
                      {missonPoints.map((data, i) => (
                        <ul
                          key={i}
                          className="grid grid-cols-2 font-normal text-[18px] gap-4"
                        >
                          <li>{data}</li>
                        </ul>
                      ))}
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="vision" className="py-8">
                  <div className="space-y-4">
                    <div className="text-[18px] font-semibold">
                      {ourVisonTitle}
                    </div>
                    <p className="text-[18px] text-gray-500 text-justify">
                      {visonDescription}
                    </p>
                    <div>
                      {visionPoints.map((data, i) => (
                        <ul
                          key={i}
                          className="grid grid-cols-2 font-normal text-[18px] gap-4"
                        >
                          <li>{data}</li>
                        </ul>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </motion.div>
        <motion.div
          whileInView={{ opacity: 1 }} // Triggers the animation when the element is in view
          initial={{ opacity: 0 }} // Initial state when not in view
          transition={{ duration: 0.6, delay: 0.5 }} // Delay for staggered animation
          viewport={{ once: true }}
          className="flex xl:space-x-5 xl:w-1/2 w-full "
        >
          <div>
            <Image
              alt="about us image"
              height={1000}
              width={1000}
              src={`${process.env.URL}${image}`}
              className="xl:w-[675px] xl:h-[572px] w-full object-cover rounded-xl"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default LandingPageWhyChooseUs;
