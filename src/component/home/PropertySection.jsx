import { useRef, useState, useEffect } from "react";
import PropertyCard from "./PropertyCard";
import propertyData from "../../data/propertyData";

const PropertySection = () => {
  const scrollRef = useRef(null);

  const [showRight, setShowRight] = useState(true);
  const [showLeft, setShowLeft] = useState(false);

  const handleScroll = () => {
    const el = scrollRef.current;

    if (!el) return;

    const scrollLeft = el.scrollLeft;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (scrollLeft <= 5) {
      setShowRight(true);
      setShowLeft(false);
    } else if (scrollLeft >= maxScroll - 5) {
      setShowRight(false);
      setShowLeft(true);
    } else {
      setShowRight(false);
      setShowLeft(false);
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <section className="relative">

      <h3 className="text-center text-gray-500 text-xl font-semibold tracking-wider uppercase mb-2">
        Explore Real Estate Options
      </h3>

      {/* Right Indicator */}
      {showRight && (
        <div
          className="absolute right-2 top-1/2 -translate-y-1/2
          z-20 pointer-events-none"
        >
          <div
            className="w-10 h-10 rounded-full bg-white/90
            shadow-lg flex items-center justify-center
            animate-pulse"
          >
            <i className="ri-arrow-right-line text-2xl text-gray-700"></i>
          </div>
        </div>
      )}

      {/* Left Indicator */}
      {showLeft && (
        <div
          className="absolute left-2 top-1/2 -translate-y-1/2
          z-20 pointer-events-none"
        >
          <div
            className="w-10 h-10 rounded-full bg-white/90
            shadow-lg flex items-center justify-center
            animate-pulse"
          >
            <i className="ri-arrow-left-line text-2xl text-gray-700"></i>
          </div>
        </div>
      )}

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-10 overflow-x-auto scroll-smooth scrollbar-hide mb-1"
      >
        {propertyData.map((item) => (
          <PropertyCard
            key={item.id}
            title={item.title}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
};

export default PropertySection;