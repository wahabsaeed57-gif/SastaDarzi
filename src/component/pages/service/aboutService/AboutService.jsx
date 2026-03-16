import { bannerimages } from "../../../../assets/banner";
import { GoCheckCircleFill } from "react-icons/go";
import React from "react";

const TailorSection = () => {
  return (
    <section className="bg-[#0f0f0f]  px-6 lg:px-16 lg:py-25 text-white">
      <div className="grid lg:grid-cols-2 gap-6 items-center">
        <div>
          <img
            src={bannerimages.tailorWork}
            alt="Tailor Dresses"
            className="w-full h-[420px] object-cover "
          />
        </div>

        <div>
          <h2 className="text-3xl nt-5 md:text-5xl font-bold text-[#e6c16a] leading-tight mb-5">
            Why Choose SastaDarzi <br /> For Your Stitching Needs?
          </h2>

          <ul className="space-y-3 text-white font-semibold mt-3 text-lg">
            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-3" />
              100% Custom-Fitted Dresses
            </li>

            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-1" />
              Manual or AI-Based Body Measurements
            </li>

            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-1" />
              Guaranteed On-Time Delivery
            </li>

            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-1" />
              Doorstep Pickup & Delivery Across Lahore
            </li>

            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-1" />
              Experienced Female & Male Karigars
            </li>

            <li className="flex items-start gap-3">
              <GoCheckCircleFill className="text-[#e6c16a] mt-1" />
              Real-Time Order Tracking via App
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TailorSection;
