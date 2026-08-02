import SearchCard from "./SearchCard";
import PropertySection from "./PropertySection";
import React from "react";
import InvestorDashboard from "./InvestorDashboard";

const Hero = () => {
  return (
    <section
      className="relative overflow-hidden h-[calc(100vh-4rem)] px-20 flex flex-col"
      style={{
        background:
          "radial-gradient(circle at left bottom, #FFD9A8 0%, #FFF0D8 35%, #FFFFFF 75%)",
      }}
    >
      <div className="flex w-full justify-between items-start flex-1 pt-14">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold leading-tight text-black">
            Find Your <br />
            <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Dream Home
            </span>
            <br />
            With Confidence.
          </h1>

          <p className="text-gray-500 mt-8 text-2xl flex flex-wrap gap-x-1.5 leading-sung font-medium">
            {"Discover verified properties with a modern and simple experience."
              .split(" ")
              .map((word, index) => (
                <React.Fragment key={index}>
                  <span className="transition-all duration-200 cursor-default hover:text-blue-300 hover:scale-110 hover:drop-shadow-[0_2px_8px_rgba(37,99,235,0.3)] has-[+span]:text-black/40 [:has(+_span:hover)_&]:text-blue-400">
                    {word}
                  </span>
                  {index === 6 && <span className="basis-full h-0"></span>}
                </React.Fragment>
              ))}
          </p>

          <div className="flex gap-10 text-xl mt-5">
            <button className="bg-black cursor-pointer text-white w-45 h-12 text-2xl font-semibold rounded-full transition-all duration-300 hover:bg-cyan-500 hover:shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-1">
              Explore
            </button>

            <button className="border cursor-pointer border-gray-400 w-45 h-12 text-2xl rounded-full transition-all duration-300 hover:border-cyan-500 hover:text-cyan-500 hover:shadow-md hover:shadow-cyan-500/20">
              Learn More
            </button>
          </div>
        </div>

        <div>
          <SearchCard />
          <InvestorDashboard />
        </div>
      </div>

      <div className="px-6">
        <PropertySection />
      </div>
    </section>
  );
};

export default Hero;