// Navbar.tsx
"use client";
import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Menu, X } from "lucide-react"; // for toggle icons

export const Navbar = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationItems = [
    { label: "Home", active: true },
    { label: "Services", active: false },
    { label: "About", active: false },
    { label: "Testimonios", active: false },
  ];

  return (
    <header className="w-full relative z-50">
      <div
        className="
          mx-auto w-[95%] max-w-[1211px]
          h-auto md:h-[113px]
          flex items-center justify-between
          px-4 sm:px-8 md:px-[61px]
          py-4 md:py-0
          rounded-[100px]
          border border-transparent
          backdrop-blur-[12.5px] backdrop-brightness-[100%]
          bg-[linear-gradient(139deg,rgba(255,255,255,0.8)_38%,rgba(212,208,208,0.32)_100%)]
          relative overflow-hidden
          before:content-[''] before:absolute before:inset-0 before:p-0
          before:rounded-[100px]
          before:[background:linear-gradient(140deg,rgba(255,0,0,1)_0%,rgba(0,3,26,0.05)_51%,rgba(0,0,0,1)_100%)]
          before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
          before:[-webkit-mask-composite:xor] before:[mask-composite:exclude]
          before:z-[1] before:pointer-events-none
        "
      >
        {/* Logo */}
        <img
          className="w-[150px] sm:w-[180px] md:w-56 h-auto object-contain relative z-10"
          alt="Company Logo"
          src="/image-1-1.png"
        />

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative z-20 text-[#ec160a] focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation (Desktop) */}
        <nav
          className="
            hidden md:flex items-center justify-center gap-[41px]
            relative z-10
          "
        >
          {navigationItems.map((item, index) => (
            <div key={index} className="relative">
              <a
                href="#"
                className={`[font-family:'Inter',Helvetica] font-normal text-[16px] leading-8 whitespace-nowrap ${
                  item.active ? "text-[#ec160a]" : "text-black"
                }`}
              >
                {item.label}
              </a>
              {item.active && (
                <div className="absolute top-[28px] left-0 w-11 h-0.5 bg-[#ec160a]" />
              )}
            </div>
          ))}
        </nav>

        {/* Contact Button (Desktop) */}
        <Button
          className="
            hidden md:block
            bg-[#ec160a] hover:bg-[#d01409]
            text-white rounded-[31.5px]
            h-[53px] px-[31px]
            [font-family:'Inter',Helvetica] font-bold text-lg
            relative z-10
          "
        >
          Contact Us
        </Button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div
          className="
            md:hidden absolute top-[90px] left-0 w-full
            bg-[linear-gradient(139deg,rgba(255,255,255,0.95)_38%,rgba(212,208,208,0.85)_100%)]
            backdrop-blur-[12.5px]
            flex flex-col items-center gap-4 py-6
            shadow-lg animate-slideDown
          "
        >
          {navigationItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`[font-family:'Inter',Helvetica] font-medium text-[16px] ${
                item.active ? "text-[#ec160a]" : "text-black"
              }`}
            >
              {item.label}
            </a>
          ))}
          <Button
            className="
              bg-[#ec160a] hover:bg-[#d01409]
              text-white rounded-[31.5px]
              h-[50px] px-[30px]
              [font-family:'Inter',Helvetica] font-bold text-[16px]
            "
          >
            Contact Us
          </Button>
        </div>
      )}
    </header>
  );
};
