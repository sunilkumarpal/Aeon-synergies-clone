import React from "react";
import image from "../assets/72f7a40a.png";

import { useState } from "react";

function CalendarSection() {
const [month] = useState("January 2025");


const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dates = [29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];


return (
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


);
}

export default CalendarSection;