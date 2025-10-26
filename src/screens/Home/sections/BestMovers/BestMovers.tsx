import React from "react";

const statistics = [
  { text: "1,945 Annual Moves" },
  { text: "149,865 Kilometers per Year" },
  { text: "372 Storage Units" },
];

export const BestMovers = (): JSX.Element => {
  return (
    <section className="w-full flex justify-center py-12 bg-white">
      <div className="relative w-full max-w-[1149px] flex flex-col md:flex-row items-start gap-12 px-4">
        
        {/* Left image */}
        <div className="relative w-full md:w-[399px] h-[340px] flex-shrink-0">
          <img
            className="absolute top-4 left-[-40px] w-full h-full rounded-[10px] object-cover"
            alt="Smiling young latin"
            src="/smiling-young-latin-lady-with-dumbbells-sportswear-shooting-vide.png"
          />
          <img
            className="absolute top-[48px] left-[80%] -translate-x-1/2 w-72 h-[280px] rounded-[10px] border border-solid border-[#ec160a] object-cover"
            alt="Mask group"
            src="/mask-group-2.png"
          />
        </div>

        {/* Right text and statistics */}
        <div className="flex flex-col gap-4 md:mt-2 mt-10 md:ml-8 lg:ml-10">
          <div className="text-left mb-6">
            <h2 className="font-[Poppins] font-bold text-[50px] leading-[75px]">
              <span className="text-black">We Are The </span>
              <span className="text-[#ec160a]">Best Movers!</span>
            </h2>
            <p className="font-[Poppins] text-black text-lg leading-7 mt-2 max-w-[500px]">
              Aarion Moving Moves Thousands Of People Every Year And Every Client
              Is Treated As If They Were The Only One In The World.
              <br /> Each Of Our Customers, Regardless Of The Size Of The Move,
              Receives First-class Service!
            </p>
          </div>

          <div className="flex flex-col gap-2">
            {statistics.map((stat, index) => (
              <div key={index} className="flex items-start gap-4">
                {/* Your original circle and line design */}
                <div className="relative flex flex-col items-center">
                  <div className="w-3.5 h-3.5 rounded-[7px] border-4 border-solid border-[#ec160a]" />
                  {index < statistics.length - 1 && (
                    <img
                      className="absolute top-[10px] left-[6px] w-[3px] h-[21px]"
                      alt="Vector"
                      src="/vector-7072.svg"
                    />
                  )}
                </div>
              {/* Statistic text */}
<span className="font-[Poppins] text-black text-base leading-2 -mt-1">
  {stat.text}
</span>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
