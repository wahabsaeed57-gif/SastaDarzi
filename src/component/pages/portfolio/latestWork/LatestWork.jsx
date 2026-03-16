import React, { useState } from "react";
import { latestWork } from "../../../utlies/utilie";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import Share from "yet-another-react-lightbox/plugins/share";
import "yet-another-react-lightbox/styles.css";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/captions.css";


const LatestWork = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <section className="bg-[#2D2D2D] text-white py-26 px-6 lg:px-26">
      <div className="text-center mb-16  mx-auto">
        <h1 className="text-2xl md:text-5xl font-bold mb-6">
          Checkout Our Latest Work
        </h1>

        <p className="text-[#BDBDBD] text-sm md:text-base leading-relaxed">
          At Sasta Darzi, We specialize in stitching services for all major
          brands, delivering exceptional craftsmanship for every style. From
          elegant designer wear to everyday essentials, we ensure each piece is
          tailored to perfection, meeting the unique demands of our clients with
          quality and precision.
        </p>
      </div>
      <div className="flex justify-center mb-6">
        <div className="w-30 h-[4px] bg-white "></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {latestWork.map((imag, i) => (
          <img
            key={i}
            src={imag.img}
            alt={imag.name}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            className="cursor-pointer w-full h-full rounded-sm object-cover "
          />
        ))}
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={latestWork.map((imag) => ({ src: imag.img, title:imag.name }))}
      
        plugins={[Zoom, Download, Share, Captions]}
       
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
        }}
      />
    </section>
  );
};

export default LatestWork;
