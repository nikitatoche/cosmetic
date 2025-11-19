import React from "react";
// Use centralized asset index for images
import { Img8 as imgLogo } from "../assets";
import { Link } from "react-router-dom"; 

function Navbar() {
  return (
    <div
      className="w-full shadow-md text-white px-6 py-3 flex justify-between items-center"
      style={{ backgroundColor: 'var(--primary)' }}
    >
      <Link className="flex items-center gap-3" to="/">
        <img 
          src={imgLogo} 
          alt="logo" 
          className="w-14 h-14" 
        />
        <span className="text-3xl font-bold"> Cosmetic Studio</span>
      </Link>
    </div>
  );
}

export default Navbar;
