import React from "react";
import { logoImages } from "../../assets/logo";
import { Copyright } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-50 text-gray-600 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

       
        <div>
      <div className="w-24 h-24 mb-6 ml-26 flex items-center justify-center rounded ">
  <img src={logoImages.logo} alt="logo" className="w-full h-auto" />
</div>
          

          <p className="text-xs ml-10 leading-relaxed text-gray-400">
            Premium digital tailoring unit based in Lahore. Bringing expert
            craftsmanship and designer finishing directly to your doorstep,
            worldwide.
          </p>
        </div>

   
        <div>
          <h3 className="text-yellow-500 font-semibold mb-4 tracking-wider">
            SERVICES
          </h3>

          <div className="w-10 h-[2px] bg-yellow-500 mb-6"></div>

         <ul className="space-y-3 text-gray-300 h cursor-pointer text-sm">
  <li className="transition-transform duration-300 hover:text-yellow-500 hover:translate-x-2">Stitching Services</li>
  <li className="transition-transform duration-300  hover:text-yellow-500  hover:text-yellow-500  hover:translate-x-2">Alteration Services</li>
  <li className="transition-transform duration-300 hover:text-yellow-500  hover:translate-x-2">World Wide Delivery</li>
  <li className="transition-transform duration-300  hover:text-yellow-500 hover:translate-x-2">Privacy Policy</li>
  <li className="transition-transform duration-300  hover:text-yellow-500  hover:translate-x-2">Terms & Conditions</li>
</ul>
        </div>

      
        <div>
          <h3 className="text-yellow-500 font-semibold mb-4 text-xs tracking-wider">
            VISIT US
          </h3>

          <div className="w-10 h-[2px] bg-yellow-500 mb-6"></div>

          <div className="space-y-4 text-xs">
            <div>
              <p className="text-yellow-500 font-medium">Address</p>
              <p className="text-gray-400">
                Shop No 48 ground floor, Usmania Tower, Wapda Town, Lahore
              </p>
            </div>

            <div>
              <p className="text-yellow-500 font-medium">Phone</p>
              <p className="text-gray-400">+92 315 8212978</p>
            </div>

            <div>
              <p className="text-yellow-500 font-medium">Email</p>
              <p className="text-gray-400">info@sastadarzi.com</p>
            </div>
          </div>
        </div>

    
        <div>
          <h3 className="text-yellow-500 font-semibold mb-4 text-xs tracking-wider">
            BUSINESS HOURS
          </h3>

          <div className="w-10 h-[2px] bg-yellow-500 mb-6"></div>

          <div className=" text-sm">
            <div className="flex justify-between ">
              <span className="text-xs text-white">Mon - Sat</span>
              <span className="text-xs !text-gray-400 ">10:00AM - 10:00PM</span>
            </div>

            <div className="flex text-xs mt-5 justify-between">
              <span className="text-white">Sunday</span>
              <span className="!text-gray-400">02:30PM - 10:00PM</span>
            </div>

            <p className="text-gray-500 text-xs pt-4">
              * Online bookings are available 24/7 via our website.
            </p>
          </div>
        </div>
      </div>

  
      <div className="  mt-12 pt-6 text-center text-gray-500 text-sm flex items-center justify-center gap-2">
  <Copyright size={15}/>
  <span>2026 SASTA DARZI. ALL RIGHTS RESERVED.</span>
</div>
    </footer>
  );
};

export default Footer;