import PropertyCard from "./PropertyCard";
import propertyData from "../../data/propertyData";

const PropertySection = () => {
  return (
    <section >

      {/* Heading */}
      <h3 className="text-center text-gray-500 text-sm font-semibold tracking-wider uppercase mb-2">
        Explore Real Estate Options
      </h3>

      {/* Scroll Cards */}
      <div className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide">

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