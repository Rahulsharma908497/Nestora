import SearchCard from "./SearchCard";
import PropertySection from "./PropertySection";

const Hero = () => {
  return (
    <section
  className="relative overflow-hidden h-[calc(100vh-40px)] px-14 flex flex-col"
  style={{
    background:
      "radial-gradient(circle at left bottom, #FFD9A8 0%, #FFF0D8 35%, #FFFFFF 75%)",
  }}
>

      {/* Upper Part */}
      <div className="flex justify-between flex-1">

        {/* Left */}
        <div className="max-w-xl">

          <h2 className="text-3xl mt-8 font-bold leading-tight text-black">
            Find Your <br />
            <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Dream Home
            </span>
            <br />
            With Confidence.
          </h2>

          <p className="text-gray-500 mt-6 flex flex-wrap gap-x-1.5 leading-relaxed font-medium">
          {"Discover verified properties with a modern and simple experience."
              .split(" ")
              .map((word, index) => (
          <span
            key={index}
            className="transition-all duration-200 cursor-default hover:text-blue-300 hover:scale-110 hover:drop-shadow-[0_2px_8px_rgba(37,99,235,0.3)] has-[+span]:text-black/40 [:has(+_span:hover)_&]:text-blue-400"
            >
            {word}
          </span>
    ))}
</p>

          <div className="flex gap-6 mt-4">
            <button
              className="bg-black cursor-pointer text-white px-6 py-1 rounded-full
              transition-all duration-300
              hover:bg-cyan-500 hover:shadow-lg hover:shadow-cyan-500/40
              hover:-translate-y-1"
            >
              Explore
            </button>

            <button
              className="border cursor-pointer border-gray-400 px-6 py-1 rounded-full
              transition-all duration-300
              hover:border-cyan-500 hover:text-cyan-500
              hover:shadow-md hover:shadow-cyan-500/20"
            >
              Learn More
            </button>
          </div>

        </div>

        {/* Right */}
        <div className="relative w-[60%] flex justify-center">

          <SearchCard />

        </div>

      </div>

      {/* Bottom Section */}
      <div className="h-40">
        <PropertySection />
      </div>

    </section>
  );
};

export default Hero;