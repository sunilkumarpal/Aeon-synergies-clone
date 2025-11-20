import React from "react";
import Technology from "../assets/Technology.avif";

 function TechnologyCard() {
  return (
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
  );
}

export default TechnologyCard;
