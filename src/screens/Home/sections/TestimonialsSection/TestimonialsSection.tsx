import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonialData = {
  name: "John Martin",
  company: "Restoration Company",
  avatar: "/user.png",
  quote:
    "Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.",
  rating: 5,
};

export const TestimonialsSection = (): JSX.Element => {
  return (
   <section className="relative w-full h-[821px]">
  <img
    className="absolute inset-0 w-full h-full object-cover"
    alt="Yoga practice"
    src="/yoga-practice-exercise-class-concept-workout-200074-2490.png"
  />

  <div className="absolute inset-0 w-full h-full bg-[#00000087]" />

  <div className="relative w-full h-full flex flex-col items-center">
    {/* Heading */}
    <div className="mt-[59px] w-[519px] h-[90px] flex flex-col items-center relative">
      <div className="[font-family:'Poppins',Helvetica] font-bold text-[#ffffff] text-6xl text-center tracking-[0] leading-[normal]">
        Testimonials
      </div>

  <img
    className="absolute bottom-0 left-32 w-full max-w-[1400px] h-0.5"
    alt="Vector"
    src="/vector-4.svg"
  />

{/* Car on the line */}
<img
  className="absolute -bottom-[3px] left-[485px] w-[47px] h-[38px]"
  alt="Car on line"
  src="/Icon (1).png"
/>
    </div>

    {/* Card */}
    <div className="mt-[57px] relative">
      <Card className="w-[1049px] h-[484px] rounded-[30px] border-[none] backdrop-blur-[12.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(12.5px)_brightness(100%)] bg-[linear-gradient(139deg,rgba(255,255,255,0.04)_0%,rgba(143,143,143,0.04)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[5px] before:rounded-[30px] before:[background:linear-gradient(140deg,rgba(237,23,10,0.55)_0%,rgba(0,3,26,0)_51%,rgba(237,23,10,0.16)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
        <CardContent className="p-0 h-full">
          <div className="relative w-full h-full px-[212px] py-[69px]">
            {/* Avatar and name */}
            <div className="flex w-full items-center justify-between mb-[35px]">
              <div className="flex items-center gap-[7.3px]">
                <Avatar className="w-[66.43px] h-[66.43px]">
                  <AvatarImage
                    src={testimonialData.avatar}
                    alt={testimonialData.name}
                  />
                  <AvatarFallback>
                    {testimonialData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col gap-[1.46px]">
                  <div className="[font-family:'Rubik',Helvetica] font-medium text-[#ffffff] text-[14.6px] tracking-[0] leading-[normal] whitespace-nowrap">
                    {testimonialData.name}
                  </div>

                  <div className="[font-family:'Krub',Helvetica] font-medium text-[#ffffff] text-[11.7px] tracking-[0] leading-[17.7px] whitespace-nowrap">
                    {testimonialData.company}
                  </div>
                </div>
              </div>

              <img
                className="w-[53.18px] h-[53.18px]"
                alt="Quote"
                src="/-.png"
              />
            </div>

            {/* Testimonial text */}
            <div className="w-full [font-family:'Krub',Helvetica] font-medium italic text-[#ffffff] text-[27px] tracking-[0] leading-[40.9px] mb-[10px]">
              {testimonialData.quote}
            </div>

            {/* Stars moved up */}
            <div className="flex gap-[6.4px] -mt-1">
              {Array.from({ length: testimonialData.rating }).map(
                (_, index) => (
                  <img
                    key={index}
                    className="w-[20.57px] h-[19.64px]"
                    alt="Star"
                    src="/star-5.svg"
                  />
                )
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Arrow buttons moved to sides and up */}
      <Button
        className="absolute top-[80%] left-[-30px] w-[45px] h-[45px] bg-[#848e9221] rounded-[22.5px] border border-solid border-[#ffffff] p-0 hover:bg-[#848e9240]"
        variant="ghost"
      >
        <ChevronLeftIcon className="w-5 h-5 text-white" />
      </Button>

      <Button
        className="absolute top-[80%] right-[-30px] w-[45px] h-[45px] bg-[#848e9221] rounded-[22.5px] border border-solid border-[#ffffff] p-0 hover:bg-[#848e9240]"
        variant="ghost"
      >
        <ChevronRightIcon className="w-5 h-5 text-white" />
      </Button>
    </div>
  </div>
</section>

  );
};
