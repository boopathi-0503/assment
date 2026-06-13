import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
   <nav className="bg-[#391748] shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
             <img src="/SDC.png" alt="College Logo" className="w-12 h-12" />

          <Link to="/" className="font-bold text-white algin-text-left ">
            Sri Dharshana College Arts & Science Karur - 639007
          </Link>
          </div>

          <div className="flex gap-3 text-white dropdown-items">
            
          
              

            <Link to="/home" className="hover:text-gray-300 text-sm dropdown-item">
              Home
            </Link>

            <Link to="/students" className="hover:text-gray-300 text-sm dropdown-item">
              Student Details
            </Link>

            
                <Link to="/subjects" className="hover:text-gray-300 text-sm dropdown-item">
                  Subject Details
                </Link>
                         
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;