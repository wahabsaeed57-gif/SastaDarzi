import React from "react";
import { testi } from "../../../utlies/utilie";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  return (
    <section className="bg-[#0f0f0f] px-6 lg:px-10 py-30">
      <h1 className="text-5xl font-semibold text-center text-[#D4AF37]">
        Testimonials
      </h1>

      <p className="text-white mt-6 text-center text-base ">
        Our success stories are diverse and beautiful, they’re romantic,
        heartwarming, and feel just like a dream.
      </p>

     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-18">
  {[1, 2, 3].map((_, index) => {
    const item = testi[0]; 

    return (
      <div
        key={index}
        className="bg-primary-700 rounded-xl p-8 pt-16 relative text-white"
      >
        <div className="absolute  -top-12 left-8">
          <img
            src={item.profile}
            alt={item.name}
            className="w-20 h-20 rounded-full border-4 border-[#FFAE00] object-cover"
          />
        </div>

        <p className="text-base text-white leading-relaxed">
          {item.des}
        </p>

        <div className="border-t border-gray-300 my-6"></div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg capitalize">
              {item.name}
            </h3>
            <p className="text-base text-white">{item.gender}</p>
          </div>

          <div className="flex text-[#FFAE00] gap-1">
            {[...Array(item.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  })}
</div>
    </section>
  );
};

export default Testimonial;