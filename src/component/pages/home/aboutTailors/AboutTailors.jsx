import { bannerimages } from "../../../../assets/banner";
import { GoCheckCircleFill } from "react-icons/go";
import React from "react";

const TailorSection = () => {
  return (
    <section className="bg-primary-50 text-white py-16 px-6 lg:px-15">
      <div className="text-center m  mb-16">
        <h1 className="text-xl md:text-5xl text-center font-bold text-primary-400 0 mb-6">
          Best Ladies Tailor In Lahore
        </h1>

        <p className="text-gray-300 leading-tight text-sm md:text-base  ">
          Looking for an expert ladies tailor in Lahore ? At Sasta Darzi, we
          provide high-quality tailoring services designed to give you the
          perfect fit, every time. Whether it's custom tailoring, alterations,
          or bulk stitching for boutiques, our team specializes in creating
          exquisite garments for women. We focus on stitching premium outfits
          from top brands like Maria B, Khaadi, and many others. As an online
          tailor, we cater to clients worldwide, offering seamless stitching
          services that deliver style and comfort.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-400 mb-3">
            Why Choose SastaDarzi?
          </h2>

          <h3 className="text-xl md:text-2xl font-semibold mb-6">
            We’re Not Your Typical Tailor.
          </h3>

          <p className="text-gray-300 mb-6">
            No trial and error. No last-minute delays. No running after your
            darzi. We offer a new way to stitch – digitally managed,
            professionally delivered.
          </p>

          <ul className="space-y-3 text-gray-200">
            <li className="flex items-start gap-2">
              <span className="text-primary-100">
                {" "}
                <GoCheckCircleFill />
              </span>
              100% custom stitching with designer-level finishing
            </li>

            <li className="flex items-start gap-2">
              <span className="text-primary-100">
                <GoCheckCircleFill />
              </span>
              Timely delivery – what we promise, we deliver
            </li>

            <li className="flex items-start gap-2">
              <span className="text-primary-100">
                <GoCheckCircleFill />
              </span>
              Doorstep pickup & delivery across Lahore
            </li>

            <li className="flex items-start gap-2">
              <span className="text-primary-100">
                <GoCheckCircleFill />
              </span>
              Manual or AI body measurements
            </li>

            <li className="flex items-start gap-2">
              <span className="text-primary-100">
                <GoCheckCircleFill />
              </span>
              Expert karigars and quality control
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src={bannerimages.tailorWork}
            alt="dress"
            className="col-span-2 rounded-xl object-cover h-56 w-full"
          />

          <img
            src={bannerimages.Tailors}
            alt="tailor"
            className="!rounded-lg  object-cover h-40 w-full"
          />

          <img
            src={bannerimages.tailorWork}
            alt="dress"
            className="rounded-lg object-cover h-40 w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default TailorSection;
