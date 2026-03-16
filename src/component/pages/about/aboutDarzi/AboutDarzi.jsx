import { bannerimages } from "../../../../assets/banner";
import { GoCheckCircleFill } from "react-icons/go";
import React from "react";

const AboutDarzi = () => {
  return (
    <section className="bg-primary-50 lg:py-30 text-white  px-6 lg:px-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl px-4 font-bold text-primary-400 mb-3">
            About  SastaDarzi?
          </h2>

          <p className="text-white text-lg mb-6  px-4">
           Sasta Darzi was founded with the vision to revolutionize the stitching industry in Pakistan. The idea was born whenAman Ullah, a seasoned technical expert, digital marketing professional, and software engineer, identified the need for a modern, safe, and reliable stitching service for ladies and boutiques. Recognizing the gap in the market, Aman decided to bring his technical expertise to the fashion industry, creating a platform that combines convenience with craftsmanship.
          </p>
            <p className="text-white text-lg mb-6 px-4">
            To bring this vision to life,Sami Ullah, who has over15 years&nbsp;of experience in the stitching and tailoring industry, joined as the&nbsp;CEO of the&nbsp;company. With Sami’s extensive knowledge and Aman’s innovative approach, Sasta Darzi officially launched in September with the goal of providing premium tailoring services that cater to both individual clients and fashion boutiques. Our mission is to ensure that ladies across Pakistan and the world have access to high-quality stitching services from the comfort of their homes.
            </p>
            <p className="text-white px-4 text-lg ">
              We focus on stitching garments for renowned brands like Maria B, Khaadi, and others, offering exceptional craftsmanship that meets the highest standards. Whether you need custom tailoring or bulk stitching services,Sasta Darziis committed to delivering impeccable results with every order.
            </p>
          
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src={bannerimages.tailorWork}
            alt="dress"
            className="col-span-2 rounded-xl object-cover h-60 w-full"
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

export default AboutDarzi;
