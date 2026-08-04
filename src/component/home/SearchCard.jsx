const SearchCard = () => {
  return (
    <div className="w-150 mr-1 rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_10px_60px_rgba(0,0,0,0.3)]">
      
      {/* Tabs Row */}
      <div className="flex items-center gap-2 p-2 border-b border-white/10">
        <button className="px-6 py-2 rounded-full text-sm font-semibold bg-white text-black shadow-md cursor-pointer transition-all duration-300">
          Buy
        </button>

        <button className="flex items-center gap-1 px-6 py-2 rounded-full text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-300">
          Rent
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 px-6 py-2 rounded-full text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-300">
          Sell
          <i className="ri-arrow-down-s-line"></i>
        </button>

        <button className="flex items-center gap-1 px-6 py-2 rounded-full text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-300">
          Commercial
          <i className="ri-arrow-down-s-line"></i>
        </button>
      </div>

      {/* Search Row */}
      <div className="flex items-center h-14 px-2 gap-2">
        <button className="flex cursor-pointer items-center justify-between gap-1 w-32 h-full border-r border-white/20 group">
          <span className="text-sm font-bold tracking-wide text-white/90 group-hover:text-cyan-300 transition-colors">
            Find City
          </span>
          <i className="ri-arrow-down-s-line text-white/50 group-hover:text-cyan-300 transition-colors text-sm mr-2"></i>
        </button>

        <input
          type="text"
          placeholder="Search by city, ZIP, or address"
          className="flex-1 px-2 bg-transparent text-sm text-white placeholder-white/40 outline-none"
        />

        <button className="mx-1 w-24 h-9 cursor-pointer rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-300">
          Search
        </button>
      </div>

      {/* Quick Filter Chips */}
      <div className="flex items-center gap-2 px-4 pb-2 pt-1">
        <button className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70 hover:bg-white/20 hover:text-white cursor-pointer transition-all duration-300 border border-white/10">
          Under $500k
        </button>
        <button className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70 hover:bg-white/20 hover:text-white cursor-pointer transition-all duration-300 border border-white/10">
          3+ BHK
        </button>
        <button className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/70 hover:bg-white/20 hover:text-white cursor-pointer transition-all duration-300 border border-white/10">
          Ready to Move
        </button>
      </div>

    </div>
  );
};

export default SearchCard;