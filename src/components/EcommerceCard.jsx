import React from "react";
import shippingBoxes from "../assets/Shipping Boxes.avif";

function EcommerceCard() {
  return (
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
  );
}

export default EcommerceCard;
