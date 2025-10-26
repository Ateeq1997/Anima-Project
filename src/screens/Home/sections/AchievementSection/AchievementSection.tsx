import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const achievementsData = [
  {
    value: "1820+",
    description: "Parcels delivered since inception",
    className: "top-0 left-0",
  },
  {
    value: "99.5%",
    description: "Ibom population covered",
    className: "top-[54px] left-[calc(50%_-_142px)]",
  },
  {
    value: "300+",
    description: "Delivery agents",
    className: "top-[3px] left-[calc(50%_+_142px)]",
  },
  {
    value: "30k",
    description: "Businesses served",
    className: "top-[63px] left-[calc(100%_-_269px)]",
  },
];

export const AchievementSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <div className="relative w-full flex flex-col">
        <img
          className="w-full h-auto object-cover"
          alt="Team photo"
          src="/group-1171277280.png"
        />

        <div className="w-full bg-black py-16">
          <div className="max-w-[1248px] mx-auto px-4 flex flex-col items-center gap-11">
            <h2 className="font-semibold text-white text-[36.7px] [font-family:'Poppins',Helvetica] text-center tracking-[0] leading-normal">
              Our Achievements
            </h2>

      <div className="relative w-full max-w-[1248px] mx-auto flex justify-between items-start h-[280px]">
  {achievementsData.map((achievement, index) => (
    <Card
      key={index}
      className={`w-[264px] bg-[#18161f] rounded-[10.32px] border-[none] backdrop-blur-[12.9px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.9px)_brightness(100%)] before:content-[''] before:absolute before:inset-0 before:p-[0.86px] before:rounded-[10.32px] before:[background:linear-gradient(180deg,rgba(255,255,255,0.83)_0%,rgba(255,255,255,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none transform ${
        index % 2 === 0 ? "-translate-y-6" : "translate-y-6"
      }`}
    >
      <CardContent className="flex flex-col items-center justify-center gap-[13.76px] px-[13.76px] py-[30px]">
        <div className="inline-flex items-center justify-center gap-[13.76px]">
          <div className="inline-flex flex-col items-center justify-center gap-[3.44px]">
            <div className="text-[51.6px] [font-family:'Gilroy-Medium-Medium',Helvetica] font-medium text-white text-center tracking-[0] leading-normal">
              {achievement.value}
            </div>
            <p className="w-[160.84px] [font-family:'Gilroy-Regular-Regular',Helvetica] font-normal text-neutral-200 text-[12.9px] text-center tracking-[0] leading-normal">
              {achievement.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  ))}
</div>


          </div>
        </div>
      </div>
    </section>
  );
};
