import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { images } from "../../../utlies/utilie";

const PortfolioCarousel = () => {
  return (
    <section className="w-full border-t py-12 sm:py-14 lg:py-16 px-4">
      <h2 className="text-center text-primary-50 text-2xl sm:text-3xl font-semibold mb-10 sm:mb-14 lg:mb-16">
        Sasta Darzi Portfolio
      </h2>

      <div className="max-w-6xl mx-auto relative portfolio-slider">
        <Carousel
          showThumbs={false}
          showStatus={false}
          infiniteLoop
          autoPlay
          interval={1500}
          centerMode
          centerSlidePercentage={
            window.innerWidth < 640 ? 80 : window.innerWidth < 1024 ? 50 : 27
          }
        >
          {images.map((img, index) => (
            <div key={index} className="flex justify-start items-center">
              <div className="pb-20 flex items-center justify-center h-[150px] sm:h-[150px] lg:h-[200px]">
                <img
                  src={img}
                  alt="brand"
                  className="max-h-[80px] sm:max-h-[110px] lg:max-h-[180px] object-contain"
                />
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      <style>
        {`
      

        .portfolio-slider .dot{
        
          background:#cfcfcf;
          box-shadow:none;
          opacity:1;
          margin:0 2px;
        }

        .portfolio-slider .dot.selected{
          background:#000;
        }
        `}
      </style>
    </section>
  );
};

export default PortfolioCarousel;
