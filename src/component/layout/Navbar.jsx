const Navbar = () => {
  return (
    <nav className="w-full h-10 flex items-center px-10 bg-black text-white">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold">Nestora</h1>

      <div className="flex items-center justify-between w-full">
        <ul className="flex ml-8 items-center text-xs gap-6">
        <li className="flex items-center gap-1 cursor-pointer">
          Buy
          <i className="ri-arrow-down-s-line"></i>
          </li>
        <li className="flex items-center gap-1 cursor-pointer">
          Rent
          <i className="ri-arrow-down-s-line"></i>
        </li>
        <li className="flex items-center gap-1 cursor-pointer">
          Sell
          <i className="ri-arrow-down-s-line"></i>
        </li>
        <li className="flex items-center gap-1 cursor-pointer">
          Contact
          <i className="ri-arrow-down-s-line"></i>
        </li>
      </ul>

      {/* Button */}
      <div className="flex items-center gap-x-2 font-xs text-xs text-white hover:text-white/80 transition-all">
        <button className="bg-white/20 px-2 rounded-sm cursor-pointer">Sign in</button>
        <button className="bg-white/20 px-2 rounded-sm cursor-pointer">Sign up</button>
      </div>
      </div>

    </nav>
  );
};

export default Navbar;