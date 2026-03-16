import Button from "../../../layout/commen/button/Button";
import { services } from "../../../utlies/utilie";
import React from "react";

const StitchingServices = () => {
  return (
    <section className="bg-[#1b1b1b] py-16 px-6">
      <h2 className="text-center text-4xl md:text-5xl font-bold text-primary-400 mb-12">
        Stitching Services
      </h2>

      <div className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#3a3a3a] rounded-xl pl-5 pt-5 pr-0 pb-0 text-white flex flex-col"
          >
            <span className="text-xs bg-yellow-500/40 px-5 py-3 rounded-full w-fit">
              {service.tag}
            </span>

            <h3 className="text-xl font-semibold mt-4 mb-4">{service.title}</h3>

            <img
              src={service.image}
              alt={service.title}
              className="w-full h-60 object-cover rounded-tl-lg"
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Button variant="secondary">Explore All Services</Button>
      </div>
    </section>
  );
};

export default StitchingServices;
