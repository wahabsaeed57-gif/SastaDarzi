import StitchingServices from "./stichingService/StichingServics";
import AboutTailors from "./aboutTailors/AboutTailors";
import TestMonial from "./testimonial/TestMonial";
import Hero from "./heroSection/HeroSection";
import OnlineApp from "./onlineApp/OnlineApp";
import Question from "./question/Question";
import Tailor from "./tailor/Tailor";
import Work from "./work/Work";


const Home = () => {
  return (
    <>
      <Hero />
      <AboutTailors />
      <StitchingServices />
      <Work />
      <TestMonial />
      <Tailor />
      <OnlineApp />
      <Question />
    </>
  );
};

export default Home;
