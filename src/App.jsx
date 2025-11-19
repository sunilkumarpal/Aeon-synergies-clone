import React from "react";
import logo from "./assets/logo.png";
import Amazon from "./assets/Amazon Fleet_Back 4.avif";
import shippingBoxes from "./assets/Shipping Boxes.avif";
import Technology from "./assets/Technology.avif";
import virtualBookkeeping from "./assets/Virtual Bookkeeping 1.avif";
import accountsReceivables from "./assets/Accounts Receivables and Payable.avif";
import payrollCompliance from "./assets/Payroll and Compliance.avif";
import image from "./assets/72f7a40a.png";

// Importing icons from react-icons
// import { LinkedinIn, Facebook, Instagram, Twitter, Youtube } from 'react-icons/fa'; 




function App() {
  return (
 
    <div>
      {/* Navigation */}
      <header>
        <div className="bg-gradient-to-r from-slate-100 to-slate-300 shadow flex items-center justify-between px-8 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-3 relative">
            <img
              className="flex left-1"
              width="80"
              height="15"
              src={logo}
              alt="Aeon Synergies Logo"/>
            <div>
              <span className="text-2xl font-semibold text-gray-800">Aeon</span>
              <div className="text-base text-gray-500 -mt-1">Synergies</div>
            </div>
          </div>
          <div className="flex space-x-10">
            <a href="#" className="relative text-gray-700 hover:text-teal-700 transition">
              
              Home
            </a>
            <a href="#" className="relative text-teal-700 font-medium">
              Services
              <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-teal-700"></span>
            </a>
            <a href="#" className="relative text-gray-700 hover:text-teal-700 transition">
              About
            </a>
            <a href="#" className="relative text-gray-700 hover:text-teal-700 transition">
              Contact Us
            </a>
            <a href="#" className="relative text-gray-700 hover:text-teal-700 transition">
              Resources
            </a>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative bg-green-950">
          <div className="w-10/12 max-w-[1080px] flex sm:flex-col lg:flex-row justify-between items-center mx-auto space-x-10 py-20">
            <div className="text-4xl text-white md:text-5xl font-extrabold mb-4">
              Our <p>Solutions</p>
            </div>
            <div className="md:w-full lg:w-7/12">
              <p className="text-lg text-white mb-8">
                At Aeon Synergies, we offer a comprehensive range of services and solutions designed to streamline operations, enhance efficiency, and foster business growth. Our expert team delivers tailored strategies to meet the unique requirements of industries such as e-commerce, logistics, delivery service partners, fulfillment centers, and trucking companies, ensuring businesses stay competitive and compliant in a dynamic market.
              </p>
              <div className="bg-white w-20 h-1"></div>
            </div>
          </div>
        </section>

        {/* Industry-Centric Solutions */}
        <div className="relative w-11/12 max-w-[1080px] mx-auto pt-12 pb-0">
          <section className="py-16 text-center">
            <h1 className="text-4xl font-semibold">Industry-Centric Solutions</h1>
            <div className="w-64 h-0.5 bg-black mx-auto mt-3"></div>
          </section>

          {/* Card Section */}
          <section className="flex justify-center px-4 pb-20">
            <div className="bg-white shadow-xl rounded-2xl p-6 md:p-10 max-w-6xl flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <img
                  src= {Amazon}
                  alt="Amazon vans"
                  className="rounded-xl w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 flex flex-col justify-center">
                <h2 className="text-black text-2xl md:text-3xl font-semibold mb-4">
                  Amazon Delivery Service Partners (DSPs)
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  At Aeon Synergies, we understand the unique challenges that Amazon Delivery Service Partners (DSPs) face. That’s why we’ve developed <span className="font-semibold text-black">Aeon Miles</span>, a technology-driven solution specifically designed to streamline back-office operations and enhance the efficiency of DSP businesses.
                </p>
                <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                  Explore Services
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Second Card */}
        <section className="flex justify-center px-4 py-12">
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-6xl w-full flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-semibold mb-4">E-commerce Business</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                The e-commerce world runs on technology and smooth operations. At Aeon Synergies, we deliver customized solutions to simplify your back-office tasks, ensuring compliance and supporting your growth journey.
              </p>
              <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Explore Services
              </button>
            </div>
            <div className="md:w-1/2">
              <img
                src={shippingBoxes}
                alt="E-commerce Boxes"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Third Card */}
        <section className="flex justify-center px-4 py-12">
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-6xl w-full flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <img
                src={Technology}  
                alt="Tech Setup"
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-semibold mb-4">Information and Technology</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                At Aeon Synergies, we support technological industries with accounting, financials, recruitment, and digital solutions. Partnering with Cooter Labs, we deliver innovative services like digital marketing, software development, and website creation to drive results and ROI.
              </p>
              <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Explore Services
              </button>
            </div>
          </div>
        </section>

        {/* Business Efficiency Solutions */}
        <div className="py-16 text-center">
          <h1 className="text-4xl font-semibold items-center">Business Efficiency Solutions</h1>
          <div className="w-64 h-0.5 bg-black mx-auto mt-3"></div>
        </div>

        {/* Three Cards */}
        <section className="px-4 py-16 flex justify-center">
          <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={virtualBookkeeping}
                alt="Virtual Bookkeeping"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Virtual Bookkeeping<br />Solutions</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We provide tailored virtual bookkeeping, ensuring accurate records so you can focus on growing your business with confidence.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={accountsReceivables}
                alt="Accounts Receivables and Payable"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Accounts Receivables<br />and Payables</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We manage your receivables and payables to keep finances accurate, improve cash flow, and build trust with customers and vendors.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={payrollCompliance} 
                alt="Payroll and Compliance"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Payroll</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We provide tailored payroll solutions to simplify processes, ensure compliance, and boost employee satisfaction—saving you time and letting you focus on growing your business.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        <section className="py-16 text-center bg-pink-50">
          <div className="px-4 py-16 flex justify-center">
            <div className="max-w-6xl w-full bg-white shadow-xl rounded-2xl grid grid-cols-1 md:grid-cols-2">
              <div className="border-r px-10 py-12">
                <div className="flex flex-col items-center md:items-start">
                  <img src= {image} alt="Aeon Synergies" className="w-36 mb-8" />
                  <div className="border-t px-64 py-12"></div>
                  <p className="text-gray-600 font-medium">Aeon Synergies</p>
                  <h2 className="text-3xl font-semibold mt-2 mb-4">Discovery Call - 30 Minutes</h2>
                  <div className="flex items-center gap-2 text-gray-700 mb-6">
                    <span className="text-xl">⏱</span>
                    <span>30 min</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Share your calendar, and let’s set up a quick intro call to explore how we can help!
                  </p>
                </div>
              </div>
              <div className="px-10 py-12 relative">
                <div className="absolute -right-2 top-2 bg-gray-800 text-white text-xs px-3 py-1 rounded-full rotate-12">
                  Powered by Calendly
                </div>
                <h3 className="text-xl font-semibold mb-6">Select a Date &amp; Time</h3>
                <div className="flex items-center justify-between mb-4">
                  <button className="text-gray-600 hover:text-black">&lt;</button>
                  <p className="text-lg font-medium">November 2025</p>
                  <button className="text-gray-600 hover:text-black">&gt;</button>
                </div>
                <div className="grid grid-cols-7 text-center text-gray-500 text-sm mb-3">
                  <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
                </div>
                <div className="grid grid-cols-7 gap-3 text-center text-sm">
                  <div></div><div></div>
                  <div className="py-2">3</div>
                  <div className="py-2">4</div>
                  <div className="py-2">5</div>
                  <div className="py-2">6</div>
                  <div className="py-2">7</div>
                  <div className="py-2">1</div>
                  <div className="py-2">2</div>
                  <div className="py-2">10</div>
                  <div className="py-2">11</div>
                  <div className="py-2">12</div>
                  <div className="py-2">13</div>
                  <div className="py-2">14</div>
                  <div className="py-2">15</div>
                  <div className="py-2">16</div>
                  <div className="py-2">17</div>
                  <div className="py-2 bg-blue-500 text-white rounded-full hover:bg-blue-700 cursor-pointer">18</div>
                  <div className="py-2 bg-blue-500 text-white rounded-full hover:bg-blue-700 cursor-pointer">19</div>
                  <div className="py-2 bg-blue-500 text-white rounded-full hover:bg-blue-700 cursor-pointer">20</div>
                  <div className="py-2 bg-blue-500 text-white rounded-full hover:bg-blue-700 cursor-pointer">21</div>
                  <div className="py-2">22</div>
                  <div className="py-2">23</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">24</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">25</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">26</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">27</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">28</div>
                  <div className="py-2 bg-blue-100 text-blue-700 rounded-full">29</div>
                  <div className="py-2">30</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      {/* Footer */}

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

    </div>

   
  


  );
}

export default App;
