"use client";

import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-2 left-1/2 nav-header transform -translate-x-1/2  w-[60%] rounded-full shadow-md z-50 bg-[#002455]">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between md:justify-center h-16 items-center">

          {/* Logo */}
          <p className='text-white text-xl font-bold md:mr-5'>Portofolio.</p>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#home" className="text-white nav-links font-semibold transition-all hover:text-orange-400">Home</a>
            <a href="#about" className="text-white nav-links font-semibold transition-all hover:text-orange-400">About</a>
            <a href="#skills" className="text-white nav-links font-semibold transition-all hover:text-orange-400">Skills</a>
            <a href="#Projects" className="text-white nav-links font-semibold transition-all hover:text-orange-400">Projects</a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex justify-center items-center ">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
     <div
        className={`md:hidden absolute left-1/2 transform -translate-x-1/2 text-center top-16 w-64 respon-nav shadow-md rounded-xl transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 py-4" : "max-h-0 py-0"
        }`}
      >
        <a href="#home" className="block text-white px-6 py-2 rounded hover:bg-orange-400 hover:text-white transition">Home</a>
        <a href="#about" className="block text-white px-6 py-2 rounded hover:bg-orange-400 hover:text-white transition">About</a>
        <a href="#skills" className="block text-white px-6 py-2 rounded hover:bg-orange-400 hover:text-white transition">Skills</a>
        <a href="#Projects" className="block text-white px-6 py-2 rounded hover:bg-orange-400 hover:text-white transition">Projects</a>
      </div>
    </nav>
  );
};

export default Navbar;
