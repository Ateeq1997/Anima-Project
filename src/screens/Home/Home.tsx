import React from "react";
import { FAQFooterSection } from "./sections/FAQFooterSection";
import { AchievementSection } from "./sections/AchievementSection";
import { ServicesSection } from "./sections/ServicesSection";
import { BestMovers } from "./sections/BestMovers";
import { TestimonialsSection} from "./sections/TestimonialsSection";

// import { AchievementSection } from "./sections/AchievementSection";
import { Navbar } from "./sections/Navbar";
import { Import } from "lucide-react";

export const Home = (): JSX.Element => {
  return (
    <main className="bg-[#ffffff] overflow-hidden w-full min-w-[1440px] relative">

      {/* Wrap the navbar in a div with z-index */}
      <div className="relative z-50">
        <Navbar />
      </div>

<section className="relative w-full z-0 -mt-[110px]">
  {/* Full-width background image */}
  <div
    className="w-full h-[691px] shadow-[0px_4px_4px_#00000040] bg-cover bg-center"
    style={{ backgroundImage: "url('/image-1.png')" }}
  />

  {/* Glass overlay card */}
  <div className="absolute top-[276px] left-1/2 -translate-x-1/2 w-[90%] max-w-[1159px] h-[399px] rounded-[30px] backdrop-blur-[12.5px] bg-[linear-gradient(139deg,rgba(255,255,255,0.04)_0%,rgba(143,143,143,0.04)_100%)]" />

  {/* Heading */}
  <div className="absolute top-[321px] left-1/2 -translate-x-1/2 font-[Outfit] font-bold text-[#ff0000] text-2xl text-center">
    Welcome To aarion.ca
  </div>

<h1 className="absolute top-[380px] left-1/2 -translate-x-1/2 max-w-[90%] text-center font-[Poppins] font-bold text-[44px] leading-[72px]">
  <span className="text-black">Your moving experts in </span>
  <span className="text-[#ec160a]">Montreal</span>
  <br />
  <span className="text-[#ec160a]">and Quebec!</span>
</h1>

  {/* Subheading */}
  <div className="absolute top-[532px] left-1/2 -translate-x-1/2 w-[420px] h-[18px] flex items-center justify-center font-[Poppins] font-medium text-black text-xl text-center whitespace-nowrap">
    Our Goal Is To Make Your Life Easier.
  </div>

  {/* Button */}
  <div className="absolute top-[576px] left-1/2 -translate-x-1/2 w-64 h-[53px] flex">
    <div className="w-[258px] h-[53px] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-[53px] bg-[#1e1e1e] rounded-[31.5px]" />
      <div className="absolute top-5 left-12 w-[159px] h-[13px] flex items-center justify-center font-[Inter] font-bold text-white text-lg text-center whitespace-nowrap">
        Get a Free Quote
      </div>
    </div>
  </div>

  {/* Right flower overlay */}
<img
  className="absolute top-[580px] right-[-180px] w-auto h-[400px] object-contain"
  alt="Flower overlay"
  src="/left-element-overlay-1.png"
/>

</section>

      <BestMovers />
      <ServicesSection />
      <TestimonialsSection />
      <AchievementSection />
      {/* <AchievementSection /> */}
      <FAQFooterSection />

    </main>
  );
};
