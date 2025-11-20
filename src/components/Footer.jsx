import React from "react";
import logo from "../assets/logo.png";
function Footer() {
return (
    <footer className="bg-[#f7fefd] pt-12 pb-6 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Logo and Info */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={logo}
            alt="Aeon Synergies Logo"
            className="w-40 mb-4"
          />
          <h1 className="text-4xl font-semibold mb-1">Aeon</h1>
          <span className="text-2xl text-gray-700 mb-2">Synergies</span>
        </div>

        {/* Center: Contact + Social + Meeting Button */}
        <div className="flex flex-col justify-center items-start space-y-3">
          <div className="flex items-start gap-3">
            <span className="bg-gray-200 p-2 rounded-lg">
              <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 8V7a4 4 0 0 0-4-4H8A4 4 0 0 0 4 7v1" />
                <rect x="4" y="8" width="16" height="10" rx="2"/>
              </svg>
            </span>
            <span>
              800 N King Street, Suite 304<br />
              #3725, Wilmington,<br />
              Delaware 19801
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-gray-200 p-2 rounded-lg">
              <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="2"/>
                <polyline points="4,4 12,13 20,4"/>
              </svg>
            </span>
            <span>info@aeonsynergies.com</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-gray-200 p-2 rounded-lg">
              <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92V19a2 2 0 0 1-2.18 2 
                   A19.88 19.88 0 0 1 3 5.18
                   A2 2 0 0 1 5 3h2.09
                   a2 2 0 0 1 2 1.72l.28 2.09
                   a2 2 0 0 1-.55 1.78l-1.27 1.27"/>
              </svg>
            </span>
            <span>+1 302-498-9899</span>
          </div>
          {/* Social Icons */}
          {/* <div className="flex gap-3 mt-4">
      <a href="#" className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xl"><LinkedinIn /></a>
      <a href="#" className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xl"><Facebook /></a>
      <a href="#" className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xl"><Instagram /></a>
      <a href="#" className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xl"><Twitter /></a>
      <a href="#" className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xl"><Youtube /></a>
    </div> */}
          <button className="mt-4 bg-black text-white font-medium px-5 py-2 rounded-lg hover:bg-gray-900 transition">Schedule a Meeting</button>
        </div>
        
        {/* Right: Links + Jobs */}
        <div className="flex flex-col space-y-2 mt-4 md:mt-0 text-left">
          <nav className="mb-4 space-y-2">
            <a href="#" className="block text-gray-900 hover:text-teal-900 font-normal">Home</a>
            <a href="#" className="block text-teal-700 font-medium underline underline-offset-2">Services</a>
            <a href="#" className="block text-gray-900 hover:text-teal-900 font-normal">About</a>
            <a href="#" className="block text-gray-900 hover:text-teal-900 font-normal">Contact Us</a>
            <a href="#" className="block text-gray-900 hover:text-teal-900 font-normal">Resources</a>
          </nav>
          <div className="mt-6">
            <div className="text-gray-900 mb-1">We're looking for</div>
            <div className="text-gray-900 mb-1">talented, passionate</div>
            <div className="text-gray-900 mb-1">folks to join our team.</div>
            <a href="#" className="font-bold underline text-teal-900 underline-offset-4 mt-2 block">Jobs at Aeon Synergies</a>
          </div>
        </div>
      </div>
      {/* Copyright & Bottom links */}
      <div className="border-t border-gray-300 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between px-6">
        <span className="text-gray-700 text-base">
          © 2024 by Aeon Synergies. All Rights are Reserved
        </span>
        <nav className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="text-gray-800 hover:text-teal-900 text-base">Privacy Policy</a>
          <a href="#" className="text-gray-800 hover:text-teal-900 text-base">Terms and Conditions</a>
        </nav>
      </div>
      {/* Floating button bottom-right */}
      <div className="fixed bottom-6 right-6">
        <button className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white shadow-lg text-3xl border-2 border-teal-400 hover:scale-105 transition cursor-pointer">
          <span role="img" aria-label="support">⚽</span>
        </button>
      </div>
    </footer>


);
}

export default Footer;