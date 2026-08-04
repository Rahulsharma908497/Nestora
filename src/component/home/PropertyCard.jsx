const PropertyCard = ({ title, image, price, badge }) => {
  return (
    <div
      className="relative bg-white min-w-50 w-58 shrink-0 rounded-t-2xl overflow-hidden
      shadow-md hover:shadow-xl transition-all duration-300
      cursor-pointer hover:-translate-y-1"
    >
      
      <div className="h-36 overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />

        {badge && (
          <span className="absolute top-2 left-2 bg-cyan-500 text-white text-[10px] font-semibold px-2 py-1 rounded-full shadow-md">
            {badge}
          </span>
        )}
      </div>

      <div className="p-2">
        <h3 className="text-xs font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">
          {title}
        </h3>
        {price && (
          <p className="text-[11px] text-gray-500 mt-1">
            Starting <span className="font-semibold text-gray-700">{price}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default PropertyCard;