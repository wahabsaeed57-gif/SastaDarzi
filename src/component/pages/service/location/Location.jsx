import React from "react";
import { areasLeft, areasRight } from "../../../utlies/utilie";

const DeliveryAreas = () => {
  return (
    <section className="bg-[#212121] text-white py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#e7c873] mb-6 leading-tight">
            Pickup & Delivery Available Across Lahore
          </h2>

          <p className="text-white mb-6 text-base sm:text-lg">
            We provide doorstep pickup and delivery across all major sectors
            including:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-base max-w-[350px]">
            <ul className="space-y-2 list-disc pl-5">
              {areasLeft.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>

            <ul className="space-y-2 list-disc pl-5">
              {areasRight.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="w-full h-[280px] sm:h-[350px] lg:h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.809377835725!2d74.2625184743863!3d31.419377652126947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391900fffdbac00f%3A0x497c2432e9afdf79!2sUsmania%20Tower%202!5e0!3m2!1sen!2s!4v1773293519077!5m2!1sen!2s"
            className="w-full h-full "
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default DeliveryAreas;
