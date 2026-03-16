import AboutService from "../service/aboutService/AboutService";
import HeroSection from "../service/heroSection/HeroSection";
import CoreServices from "./coreServices/CoreService";
import Location from "./location/Location";
import React from "react";

const Service = () => {
  return (
    <>
      <HeroSection />
      <AboutService />
      <CoreServices />
      <Location />
    </>
  );
};

export default Service;
