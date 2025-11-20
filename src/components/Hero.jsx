import React from "react";
function Hero() {
  return (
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
  );
}

export default Hero;
