import SearchCard from "./SearchCard";
import PropertySection from "./PropertySection";
import React from "react";
import InvestorDashboard from "./InvestorDashboard";

const Hero = () => {
  return (
    <section
      className="absolute z-10 top-10
left-0 w-full h-[calc(100vh-40px)] px-20 flex flex-col"
    >
      <div className="flex w-full justify-between items-start flex-1 pt-14">
        <div className="max-w-2xl">
          <div className="flex items-end">
            <h1 className="text-5xl font-bold leading-tight text-white">
              Find Your <br />
            <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Dream Home
            </span>
              <br />
              With Confidence
            </h1>

            <div className="flex items-center ml-5 mb-2 gap-2 bg-yellow-400/10 border border-yellow-400/20 rounded-full pl-3 pr-4 py-1.5">
              <div className="relative w-3 h-3 flex items-center justify-center">

                {/* Soft Aura */}
                <div className="absolute w-5 h-5 rounded-full bg-yellow-400/50 blur-md animate-pulse"></div>

                {/* Outer Ring */}
                <div className="absolute w-3 h-3 inset-0 rounded-full border border-white/60 bg-white/40 backdrop-blur-sm"></div>

                {/* Glow */}
                <div className="absolute w-2 h-2 rounded-full bg-yellow-300 blur-xs opacity-90"></div>

                {/* Main Dot */}
                <div className="relative w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_#facc15]"></div>

              </div>
              <h3 className="text-sm font-semibold text-yellow-300">10k+ Active Property Listings</h3>
            </div>
            </div>

          <p className="text-gray-500 mt-4 text-xl flex flex-wrap gap-x-1.5 leading-sung font-medium">
            {"Discover verified properties with a modern and simple experience."
              .split(" ")
              .map((word, index) => (
                <React.Fragment key={index}>
                  <span className="transition-all duration-200 cursor-default hover:text-blue-300 hover:scale-110 hover:drop-shadow-[0_2px_8px_rgba(37,99,235,0.3)] has-[+span]:text-white/50 [:has(+_span:hover)_&]:text-blue-400">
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

            <button className="border cursor-pointer text-white border-gray-400 w-45 h-12 text-2xl rounded-full transition-all duration-300 hover:border-cyan-500 hover:text-cyan-500 hover:shadow-md hover:shadow-cyan-500/20">
              Learn More
            </button>
          </div>
          <div className="flex items-center gap-8 mt-8">
            <div>
              <h4 className="text-xl font-bold text-white">500+</h4>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Verified Agents</p>
            </div>

            <div className="w-px h-8 bg-gray-600"></div>

            <div>
              <h4 className="text-xl font-bold text-white">50+</h4>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Cities Covered</p>
            </div>

            <div className="w-px h-8 bg-gray-600"></div>

            <div>
              <h4 className="text-xl font-bold text-white">98%</h4>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div>
          <SearchCard />
          <InvestorDashboard />
        </div>
      </div>

      <div className="px-6 -mt-8">
        <PropertySection />
      </div>
    </section>
  );
};

export default Hero;