import React from "react";

const Button = ({ variant = "primary", children, className = "", onClick }) => {
  const baseStyle = "flex items-center justify-center";

  const variants = {
    primary:
      " cursor-pointer font-bold text-[14px] bg-primary-50 text-white hover:bg-primary-100",
    secondary:
       "bg-primary-400 hover:bg-primary-50 cursor-pointer text-white px-8 py-3 rounded-lg font-medium transition"
        
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
