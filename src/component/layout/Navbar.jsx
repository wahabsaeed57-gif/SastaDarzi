import React, { useState } from "react";
import { logoImages } from "../../assets/logo";
import Button from "../layout/commen/button/Button";
import {useNavigate} from "react-router-dom"
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate =useNavigate()

  return (
    <nav className="w-full px-5 lg:px-20 py-3 flex items-center justify-between relative z-50">
      <div className="flex-1">
        <img src={logoImages.logo} onClick={()=>navigate('/')} alt="logo" className="w-24" />
      </div>

      <div className="flex-1 flex justify-center md:hidden">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <ul className="hidden md:flex items-center gap-8 font-semibold text-primary-50 text-lg">
        <li onClick={()=>navigate('/')} className="cursor-pointer ">Home</li>
        <li onClick={()=>navigate('/about')} className="cursor-pointer">About Us</li>
        <li onClick={()=>navigate('/service')}  className="cursor-pointer">Services</li>
        <li onClick={()=>navigate('/portfolio ')}  className="cursor-pointer">Portfolio</li>
        <li onClick={()=>navigate('/contact')} className="cursor-pointer">Contact Us</li>
      </ul>

      <div className="flex-1 flex justify-end">
        <Button  onClick={()=>navigate('/login')} className="px-6 py-2 font-semibold whitespace-nowrap">
          SIGN IN NOW
        </Button>
      </div>

     {isMobileMenuOpen && (
  <>
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      onClick={() => setIsMobileMenuOpen(false)}
    ></div>


    <div className="fixed top-0 left-0 w-full h-full z-50 flex justify-start">
      <ul className="flex flex-col gap-6 bg-white w-64 h-90 p-6 shadow-md font-semibold text-lg relative">
        
       
        <button
          className="absolute top-4 right-4 text-gray-700 text-2xl"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={28} />
        </button>

        <li className="border-b pb-2 cursor-pointer">Home</li>
        <li className="border-b pb-2 cursor-pointer">About Us</li>
        <li className="border-b pb-2 cursor-pointer">Services</li>
        <li className="border-b pb-2 cursor-pointer">Portfolio</li>
        <li className="border-b pb-2 cursor-pointer">Contact Us</li>
      </ul>
    </div>
  </>
)}
    </nav>
  );
};

export default Navbar;
