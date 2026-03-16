import HeroSection from "./heroSection/HeroSection";
import Testimonial from "./testimonials/Testimonial";
import MissionVision from "./mission/MissionVision";
import AboutDarzi from "./aboutDarzi/AboutDarzi";
import Work from "../home/work/Work";
import React from "react";

const About = () => {
  return (
    <>
      <HeroSection />
      <AboutDarzi />
      <MissionVision />
      <Work />
      <Testimonial />
    </>
  );
};

export default About;
