import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const servicesData = [
  {
    image:
      "/trainer-assisting-group-people-with-stretching-exercise-1170-192.png",
    title: "Residential Moving",
  },
  {
    image: "/yoga-group-circle-1303-7751.png",
    title: "Commercial Moving",
  },
  {
    image:
      "/sporty-young-woman-doing-yoga-practice-isolated-white-space-fit-.png",
    title: "Piano Transport",
  },
  {
    image:
      "/trainer-assisting-group-people-with-stretching-exercise-1170-192-1.png",
    title: "Post-disaster Services",
  },
  {
    image: "/yoga-group-circle-1303-7751-1.png",
    title: "Storage Service",
  },
  {
    image:
      "/sporty-young-woman-doing-yoga-practice-isolated-white-space-fit--1.png",
    title: "Ivac (for Women Victims Of Abuse)",
  },
];

export const ServicesSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f9f9f9] py-12">
      <div className="flex flex-col items-center gap-6">
       <div className="flex flex-col items-center mt-6 relative">
  {/* Heading with car */}
  <div className="relative flex items-center justify-center w-full max-w-[800px]">
    <h2 className="font-normal text-[44px] [font-family:'Poppins',Helvetica] text-center tracking-[0] leading-[normal]">
      <span className="font-bold text-black">Our </span>
      <span className="font-bold text-[#ec160a]">Services</span>
    </h2>

    {/* Extended line */}
   <img
  className="absolute -bottom-[-2px] left-[75px] w-[700px] h-0.5"
  alt="Vector"
  src="/vector-4.svg"
/>
    {/* Car image on top of line */}
    <img
      className="absolute -bottom-[3px] left-[310px] w-[47px] h-[38px]"
      alt="Car on line"
      src="/group-1171277274.png"
    />
  </div>
</div>

        <div className="grid grid-cols-3 gap-6 max-w-[1115px] w-full px-4">
          {servicesData.map((service, index) => (
            <Card
              key={index}
              className="bg-[#ffffff] rounded-[20px] border border-solid border-[#ec160a45] shadow-[0px_4px_15.1px_#00000040] overflow-hidden"
            >
              <CardContent className="p-0 flex flex-col">
                <img
                  className="w-full h-[205px] rounded-t-[20px] border-b border-solid border-[#ec160a45] object-cover p-[22px] pb-0"
                  alt={service.title}
                  src={service.image}
                />
                <div className="flex items-center justify-center min-h-[122px] px-4 py-6">
                  <p className="[font-family:'Poppins',Helvetica] font-medium text-black text-[26px] text-center tracking-[0] leading-[normal]">
                    {service.title}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button className="bg-[#1e1e1e] rounded-[31.5px] border border-solid border-transparent h-[53px] px-12 hover:bg-[#1e1e1e]/90">
          <span className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-lg tracking-[0] leading-[normal] whitespace-nowrap">
            See All Services
          </span>
        </Button>
      </div>
    </section>
  );
};
