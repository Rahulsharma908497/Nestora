
const SearchCard = () => {
  return (
    <div className="w-200 mr-1">
      <div style={{ background: 'linear-gradient(90deg,#EAFBF8,#DDF8F4)' }} className="flex items-center text-lg rounded-t-3xl h-14 border-b border-gray-200">
        <button className="h-full px-8 cursor-pointer font-semibold border-b-[3px] border-blue-600">
          Buy
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-8 text-gray-500 hover:text-black">
          Rent
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-6 text-gray-500 hover:text-black">
          Sell
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 h-full cursor-pointer px-6 text-gray-500 hover:text-black">
          Commercial
          <i className="ri-arrow-down-s-line"></i>
        </button>
      </div>

      <div className="flex items-center h-13 shadow-[0_10px_60px_rgba(0,0,0,0.12)] border border-white/80">
        <button className="flex cursor-pointer ml-4 items-center justify-between gap-1 w-40 h-full border-r border-gray-300 transition-all duration-300 hover:text-blue-600 group">
          <span className="text-[15px] font-bold tracking-widest font-sans antialiased text-gray-700 group-hover:text-blue-600 transition-colors">
            Find City
          </span>
          <i className="ri-arrow-down-s-line text-gray-400 group-hover:text-blue-600 transition-colors text-sm mr-4"></i>
        </button>

        <input
          type="text"
          placeholder="Search your dream..."
          className="flex-1 px-4 font-stretch-50% text-sm outline-none"
        />

        <button className="mx-4 w-17 h-7 cursor-pointer rounded-xl bg-gray-600 text-white font-semibold text-xs hover:bg-gray-700 transition-colors duration-300">
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchCard;