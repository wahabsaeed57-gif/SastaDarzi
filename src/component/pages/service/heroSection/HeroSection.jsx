import { bannerimages } from "../../../../assets/banner";
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-[90vh] md:min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${bannerimages.heroImage})`,
      }}
    >
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 text-center text-white px-2 sm:px-2 lg:px-8 max-w-4xl mx-auto">
        <h1
          className="font-bold px-25 tracking-tight 
        text-xl sm:text-2xl md:text-5xl lg:text-7xl"
        >
          Don't Worry, We've Got Your Stitching Covered
        </h1>
      </div>
    </section>
  );
};

export default Hero;
