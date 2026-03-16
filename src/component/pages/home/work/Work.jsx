import React from "react";
import { bannerimages } from "../../../../assets/banner";
import { FaUpload, FaRulerCombined, FaTruck } from "react-icons/fa";

const Work = () => {
  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-4 md:px-6"
      style={{
        backgroundImage: `url(${bannerimages.Work})`,
      }}
    >
   
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 text-center text-white max-w-7xl mx-auto">
        
    
        <h1 className="font-semibold text-3xl sm:text-4xl md:text-5xl text-primary-400">
          How It Works
        </h1>

        <p className="mt-3 text-gray-200 max-w-xl mx-auto text-sm sm:text-base">
          No follow-ups. No delays. Just flawless stitching.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap- md:gap-6 place-items-center">
          
          
          <div className="border border-primary-400 rounded-lg p-4 h-[230px] w-full max-w-[230px] text-center   flex flex-col items-center justify-start">
            <div className="w-14 h-14 flex items-center justify-center bg-primary-600 rounded-full mb-3">
              <FaUpload className="text-white text-lg" />
            </div>

            <h3 className="text-2xl  font-bold mb-2">
              Upload Your Design
            </h3>

            <p className="text-white text-sm">
              Share your favorite outfit inspiration or sketch with us.
            </p>
          </div>


          <div className="border border-primary-400 rounded-lg p-4 h-[230px] w-full max-w-[230px] text-center flex flex-col items-center justify-start">
            <div className="w-14 h-14 flex items-center justify-center bg-primary-600 rounded-lg mb-3">
              <FaRulerCombined className="text-white text-lg" />
            </div>

            <h3 className="text-2xl  font-bold mb-2">
              Choose Measurement
            </h3>

            <p className="text-white text-sm">
              Pick your preferred sizing method — standard or custom.
            </p>
          </div>

         
          <div className="border border-primary-400 rounded-lg p-4 h-[230px] w-full max-w-[230px] text-center  flex flex-col items-center justify-start">
            <div className="w-14 h-14 flex items-center justify-center bg-primary-600 rounded-full mb-3">
              <FaTruck className="text-white text-lg" />
            </div>

            <h3 className="text-2xl  font-bold mb-2">
              We Stitch & Deliver
            </h3>

            <p className="text-white text-sm">
              Our skilled tailors bring your design to life with precision.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Work;