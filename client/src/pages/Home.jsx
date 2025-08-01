// eslint-disable-next-line no-unused-vars
import React from "react";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import FeaturesSection from "../components/features";

const Home = () => {
  return (
    <div className="h-heightWithoutNavbar">
      <Hero />
      <FeaturesSection/>
      <Footer />
    </div>
  );
};

export default Home;