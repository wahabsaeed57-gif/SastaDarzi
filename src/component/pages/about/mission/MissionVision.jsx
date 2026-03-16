import React from "react";

const MissionVision = () => {
  return (
    <div className="bg-[#212121] lg:py-30 px-4 sm:px-8 lg:px-10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="border-4 border-[#685D2F] rounded-lg flex flex-col  gap-10 min-h-[320px]">
          <h1 className="text-primary-400 text-center mt-5 font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our Mission
          </h1>
          <p className="text-center text-white text-base sm:text-lg px-6 pb-6">
            At Sasta Darzi, our mission is to provide safe, reliable, and
            high-quality stitching services to ladies and boutiques worldwide.
            We strive to combine tradition with innovation, ensuring that every
            garment we tailor is crafted with care, precision, and excellence.
            Our aim is to make the tailoring process seamless and accessible,
            whether through online orders or in-person consultations.
          </p>
        </div>

        <div className="border-4 border-[#685D2F] rounded-lg flex flex-col gap-10 min-h-[320px]">
          <h1 className="text-primary-400 text-center mt-5 font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our Vision
          </h1>
          <p className="text-center text-white text-base sm:text-lg px-6 pb-6">
            Our vision is to become the leading online ladies tailor in Pakistan
            and beyond, known for our expert craftsmanship and customer-focused
            approach. We aspire to expand our reach globally, continuing to
            offer bespoke tailoring services that empower women to feel
            confident in clothing tailored to their needs. We envision a future
            where Sasta Darzi becomes synonymous with high-quality tailoring for
            both everyday wear and boutique-level fashion
          </p>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
