const PropertyCard = ({ title, image }) => {
  return (
    <div
      className="bg-white min-w-50 w-58 shrink-0 rounded-t-2xl overflow-hidden
      shadow-md hover:shadow-xl transition-all duration-300
      cursor-pointer hover:-translate-y-1"
    >
      
      <div className="h-36 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      
      <div className="p-4">
        <h3 className="text-xs font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default PropertyCard;