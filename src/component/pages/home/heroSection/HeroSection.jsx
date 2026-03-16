import Button from "../../../layout/commen/button/Button";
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
          className="font-bold px-20 tracking-tight 
        text-xl sm:text-2xl md:text-5xl lg:text-7xl"
        >
          Ladies Tailoring Service, Quality You Can Trust
        </h1>

        <p
          className="mt-4 sm:mt-6 text-white 
        text-sm sm:text-base md:text-sm x-w-2xl mx-auto px-20"
        >
          From bridal couture to everyday wear — get custom-stitched dresses at
          your doorstep, delivered on time and stitched to perfection.
        </p>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <Button
            className=" bg-primary-300 hover:!bg-primary-50
            text-black font-semibold cursor-pointer
            lg:px-9 py-5 sm:px-6  sm:py-3  px-2 py-1
            rounded-lg cursor-pointer text-center
            hover:zoom-in-out transition duration-300"
          >
            Book An Appointment
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
