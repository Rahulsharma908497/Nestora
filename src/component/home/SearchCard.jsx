
const SearchCard = () => {
  return (
    <div className="w-150 mr-1">

      {/* Top Tabs */}
      <div style={{ backgroundColor: 'linear-gradient(90deg,#24C6C8,#2BB9C4)' }} className="flex items-center mt-10 text-sm rounded-t-3xl h-8 border-b border-gray-200">

        <button className="h-full px-8 cursor-pointer font-semibold border-b-[3px] border-blue-600">
              Buy
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-8 text-gray-500 hover:text-black">
          Rent
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-8 text-gray-500 hover:text-black">
          Sell
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-8 text-gray-500 hover:text-black">
          Commercial
          <i className="ri-arrow-down-s-line"></i>
        </button>

      </div>

      {/* Bottom Search */}
      <div className="flex items-center h-9 shadow-[0_10px_60px_rgba(0,0,0,0.12)]
border border-white/80">

        <button className="flex cursor-pointer ml-4 items-center justify-between gap-1 w-40 h-full border-r border-gray-300 transition-all duration-300 hover:text-blue-600 group">
        <span className="text-[13px] font-bold tracking-widest font-sans antialiased text-gray-700 group-hover:text-blue-600 transition-colors">
          Find City
        </span>
        <i className="ri-arrow-down-s-line text-gray-400 group-hover:text-blue-600 transition-colors text-sm mr-4"></i>
        </button>

        <input
          type="text"
          placeholder="Search your dream..."
          className="flex-1 px-4 font-stretch-50% text-xs outline-none"
        />

        <button className="mx-4 px-4 py-1 cursor-pointer rounded-xl bg-gray-600 text-white font-semibold text-xs hover:bg-gray-700 transition-colors duration-300">
          Search
        </button>

      </div>

    </div>
  );
};

export default SearchCard;