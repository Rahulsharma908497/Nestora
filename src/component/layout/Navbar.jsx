const Navbar = () => {
  return (
    <nav className="w-full h-14 flex items-center px-14 bg-black text-white absolute z-10 border-b border-white/10">

      {/* Logo */}
      <h1 className="text-4xl font-bold tracking-tight">
        Nestora
        <span className="text-cyan-400">.</span>
      </h1>

      <div className="flex items-center justify-between w-full">

        {/* Navigation */}
        <ul className="flex ml-16 items-center text-sm gap-8">

          <li className="cursor-pointer text-cyan-400 transition-colors duration-300">
            Home
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Services
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Buy
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Rent
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Sell
          </li>

          <li className="cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Contact
          </li>

        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-4 font-semibold">

          <button className="text-sm cursor-pointer text-white/70 hover:text-white transition-colors duration-300">
            Help
          </button>

          <button className="text-sm cursor-pointer text-white border border-white/30 px-5 py-2 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300">
            Sign in
          </button>

          <button className="text-sm font-light text-white cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            <i className="ri-menu-line text-xl"></i>
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;