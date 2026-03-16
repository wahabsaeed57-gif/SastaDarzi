import { bannerimages } from "../../../../assets/banner";
import React from "react";

const HeroSection = () => {
  return (
    <section className="w-full bg-gradient-to-r from-primary-800 to-primary-900 flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-12 relative">
      <div className="md:w-1/2 text-white z-10 text-center md:text-left space-y-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Tailor At Your Fingertips
        </h1>

        <p className="text-base sm:text-lg md:text-xl leading-relaxed">
          Get live updates, manage bookings, chat with support, and store your
          measurements in one app.
        </p>

        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 justify-center md:justify-start mt-4">
          <img
            src={bannerimages.googleFrame}
            alt="Google Play Frame"
            className="h-12 sm:h-14 md:h-16 object-contain"
          />
        </div>

        <p className="mt-6 lg:text-4xl  sm:text-2xl font-bold">Coming Soon</p>
      </div>

      <div className="md:w-1/2 relative mt-10 md:mt-0 flex justify-center md:justify-end items-center">
        <img
          src={bannerimages.mobile}
          alt="App Mobile"
          className="w-56 sm:w-72 md:w-96 lg:w-[28rem] xl:w-[32rem] h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
