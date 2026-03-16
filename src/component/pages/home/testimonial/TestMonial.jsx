import { testimonial } from "../../../utlies/utilie";
import { FaStar } from "react-icons/fa";
import React from "react";

const TestMonial = () => {
  return (
    <section className="bg-[#0f0f0f] px-10 py-16">
      <h1 className="text-4xl font-semibold text-center text-primary-400">
        Testimonials
      </h1>

      <p className="text-gray-300 mt-3 text-center text-sm max-w-2xl mx-auto">
        Our success stories are diverse and beautiful, they’re romantic,
        heartwarming, and feel just like a dream.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {testimonial.map((item) => (
          <div
            key={item.id}
            className="bg-primary-700 rounded-xl p-6 text-white"
          >
            <p className="text-sm leading-relaxed">{item.comment}</p>

            <hr className="my-8 border-white" />

            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{item.name}</h3>

              <div className="flex text-primary-400">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestMonial;
