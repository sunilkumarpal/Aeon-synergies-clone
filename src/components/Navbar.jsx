import React from "react";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <header>
      <div className="bg-gradient-to-r from-slate-100 to-slate-300 shadow flex items-center justify-between px-8 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-3 relative">
          <img className="flex left-1" width="80" src={logo} alt="Aeon Synergies Logo" />
          <div>
            <span className="text-2xl font-semibold text-gray-800">Aeon</span>
            <div className="text-base text-gray-500 -mt-1">Synergies</div>
          </div>
        </div>

        <div className="flex space-x-10">
          <a className="text-gray-700 hover:text-teal-700">Home</a>
          <a className="text-teal-700 font-medium relative">
            Services
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-teal-700"></span>
          </a>
          <a className="text-gray-700 hover:text-teal-700">About</a>
          <a className="text-gray-700 hover:text-teal-700">Contact Us</a>
          <a className="text-gray-700 hover:text-teal-700">Resources</a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;