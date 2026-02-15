import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-white py-10 mt-20 border-t-1 border-gray-500">
      <div className="w-[95%] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold">
            <span className="text-white">Menna </span>
            <span  style={{color:"orange"}}>Portfolio</span>
          </h1>
          <p className="text-gray-400 mt-2">
            Front-End Developer | Building modern and responsive web interfaces.
          </p>
        </div>

        <div className="flex gap-6 text-2xl">
          <a
            href="https://github.com/Menna-Bahgat"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-300 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/menna-bahgat-908792324/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-300 transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://wa.me/201023812306"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-300 transition duration-300"
          >
            <FaWhatsapp />
          </a>
        </div>
        <div className="text-center text-gray-500 text-sm">
            © 2026 Made with ❤️ by <span style={{color:"orange"}}>Menna Bahgat</span> 
        </div>
      </div>

      
    </footer>
  );
};

export default Footer;
