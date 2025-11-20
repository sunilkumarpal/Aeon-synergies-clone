import React from "react";
import Amazon from "../assets/Amazon Fleet_Back 4.avif";

function AmazonCard() {
  return (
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
  );
}

export default AmazonCard;
