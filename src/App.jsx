import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IndustrySolution from "./components/IndustrySolutions";
import AmazonCard from "./components/AmazonCard";
import EcommerceCard from "./components/EcommerceCard";
import TechnologyCard from "./components/TechnologyCard";
import BusinessEfficiency from "./components/BusinessEfficiency";
import CalendarSection from "./components/CalendarSection";
import Footer from "./components/Footer";
  

 function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <IndustrySolution />
      <AmazonCard />
      <EcommerceCard />
      <TechnologyCard />
      <BusinessEfficiency />
      <CalendarSection />
      <Footer />
      
    </>
  );
}

export default App;
