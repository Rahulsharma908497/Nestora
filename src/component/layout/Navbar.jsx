const Navbar = () => {
  return (
    <nav className="w-full h-16 flex items-center px-14 bg-black text-white">

      {/* Logo */}
      <h1 className="text-4xl font-bold">
        Nestora
      </h1>

      <div className="flex items-center justify-between w-full">

        {/* Navigation */}
        <ul className="flex ml-10 items-center text-lg gap-8">

          <li className="flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Buy
            <i className="ri-arrow-down-s-line"></i>
          </li>

          <li className="flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Rent
            <i className="ri-arrow-down-s-line"></i>
          </li>

          <li className="flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Sell
            <i className="ri-arrow-down-s-line"></i>
          </li>

          <li className="flex items-center gap-1 cursor-pointer hover:text-cyan-400 transition-colors duration-300">
            Contact
            <i className="ri-arrow-down-s-line"></i>
          </li>

        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-3 font-semibold text-sm">

          <button className="bg-white w-16 h-7  rounded-md ease-in-out text-slate-700 cursor-pointer hover:bg-slate-200 hover:text-slate-900 transition-all duration-300 active:scale-95">
            Sign in
          </button>

          <button className="w-18 h-8 text-sm text-white rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 transition-all duration-300 ease-in-out hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95">
            Sign up
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;