import { PlusIcon, MinusIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

const faqItems = [
  {
    question: "How far in advance should I book my move?",
    answer: "It is recommended to book your move at least 2-3 weeks in advance to secure your preferred date."
  },
  {
    question: "Do you offer packing services?",
    answer: "Yes, we provide full packing services including boxes, wrapping, and careful handling of all items."
  },
  {
    question: "Are my belongings insured during the move?",
    answer: "Absolutely. All your belongings are insured under our comprehensive moving insurance policy."
  },
  {
    question: "Do you provide long-distance moving?",
    answer: "Yes, we provide long-distance moving services across provinces and even nationwide."
  },
];

const quickLinks = ["Features", "Food Menu", "Offer", "Review", "Rider"];
const getToKnowUsLinks = ["Gift Cards", "DoorDash Stories", "LinkedIn", "Glassdoor", "Accessibility"];
const newsLinks = ["Blog", "FAQ", "Lift Media", "Press", "Presse kit"];
const contactLinks = ["WhatsApp", "Support 24"];
const footerBottomLinks = ["Privacy", "Policy", "Terms", "Services"];

export const FAQFooterSection = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full">
       <div className="relative w-full">
      {/* Frequently Asked Questions Section */}
      <div className="relative w-full bg-[#dbe8e766]">
        <img
          className="w-full h-auto object-cover"
          alt="Abstract blue"
          src="/abstract-blue-geometric-shapes-background-1.png"
        />

        <div className="absolute inset-0 flex flex-col items-center pt-[78px] px-4">
          <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[40px] text-center leading-[54.7px] mb-[87px]">
            <span className="text-black">Frequently Asked </span>
            <span className="text-[#ec160a]">Questions</span>
          </h2>

          <div className="w-full max-w-[1229px] flex flex-col">
            {faqItems.map((item, index) => (
              <React.Fragment key={index}>
                <div
                  className="flex items-center justify-between py-5 cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-2xl">
                    {item.question}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-auto p-0 hover:bg-transparent"
                  >
                    {openIndex === index ? (
                      <MinusIcon className="w-[37px] h-[37px]" />
                    ) : (
                      <PlusIcon className="w-[37px] h-[37px]" />
                    )}
                  </Button>
                </div>
                {openIndex === index && (
                  <p className="pl-4 pb-5 text-lg text-gray-700">{item.answer}</p>
                )}
                {index < faqItems.length - 1 && (
                  <Separator className="bg-gray-300" />
                )}
              </React.Fragment>
            ))}
            <Separator className="bg-gray-300 mt-5" />
          </div>
        </div>
      </div>

      {/* We look forward to making your next move Section */}
   <div className="relative w-full bg-[#feefec] py-36 px-4">
  <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center gap-4">
    <div className="flex-1 flex flex-col items-center gap-6"> {/* increased gap from 2 → 6 */}
      <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-[36px] text-center tracking-[0.23px] leading-[44px] max-w-[758px]">
        We look forward to making your next move your best ever.
      </h2>

      <div className="relative w-full max-w-[472px]">
        <div className="relative bg-white rounded-[31.5px] h-[50px] flex items-center px-[20px]">
          <Input
            type="email"
            placeholder="Enter your email address..."
            className="flex-1 border-0 bg-transparent [font-family:'Inter',Helvetica] font-light text-[#abacb3] text-sm tracking-[0.07px] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto p-0 mr-4" 
            /* add mr-4 to give space before button */
          />
           <Button className="absolute right-[-10px] h-[45px] px-12 py-[10px] bg-black rounded-[56px] shadow-[0px_10px_20px_-10px_#e9e9e966] hover:bg-black/90">
      <span className="[font-family:'Inter',Helvetica] font-semibold text-white text-lg">
        Send
      </span>
    </Button>
        </div>
      </div>
    </div>
  </div>
</div>




      {/* Footer Section */}
      <footer className="relative w-full bg-black pt-[81px] pb-[46px] px-4">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-[75px]">
            <img
              className="w-[300px] h-[55px] object-cover"
              alt="Company Logo"
              src="/image-61.png"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-36 mb-[75px]">
            <div className="flex flex-col gap-[45px]">
              <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-[17.8px] leading-[26.6px]">
                Quick links
              </h3>
              <nav className="flex flex-col gap-[11.1px]">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="opacity-75 [font-family:'Inter',Helvetica] font-normal text-[#b4b1b1] text-[17.8px] leading-[32.2px] hover:opacity-100 transition-opacity"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-[21px]">
              <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-[17.8px] leading-[26.6px]">
                Get to Know Us
              </h3>
              <nav className="[font-family:'Poppins',Helvetica] font-normal text-[#aaa7b1] text-sm leading-[34px]">
                {getToKnowUsLinks.map((link, index) => (
                  <React.Fragment key={index}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                    {index < getToKnowUsLinks.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-[45px]">
              <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-[17.8px] leading-[26.6px]">
                News
              </h3>
              <nav className="flex flex-col gap-[11.1px]">
                {newsLinks.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="opacity-75 [font-family:'Inter',Helvetica] font-normal text-[#b4b1b1] text-[17.8px] leading-[32.2px] hover:opacity-100 transition-opacity"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-[21px] ml-8"> {/* ml-8 moves it slightly right */}
  <h3 className="[font-family:'Inter',Helvetica] font-semibold text-white text-[17.8px] leading-[26.6px]">
    Contact
  </h3>
  <nav className="[font-family:'Poppins',Helvetica] font-normal text-[#aaa7b1] text-sm leading-[34px]">
    {contactLinks.map((link, index) => (
      <React.Fragment key={index}>
        <a href="#" className="hover:text-white transition-colors">
          {link}
        </a>
        {index < contactLinks.length - 1 && <br />}
      </React.Fragment>
    ))}
  </nav>
</div>

          </div>

          <Separator className="bg-white/20 mb-[25px]" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#b4b1b1] text-[15.5px] leading-[24.4px]">
              © 2023 pizza.All right reserved
            </p>
            <nav className="[font-family:'Inter',Helvetica] font-normal text-[#b4b1b1] text-[17.8px] text-right leading-[26.6px] flex gap-10">
              {footerBottomLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    {/* Person Image */}
<div className="absolute" style={{ top: '540px', right: '0px', height: '40%' }}> 
  <img
    className="h-full object-contain"
    alt="Person"
    src="/get-quote-thumb-png.png"
  />
</div>

      </div>
    </section>
  );
};
