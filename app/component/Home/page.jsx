"use client"; 
import React from "react";
import Image from "next/image";
import { Button } from "primereact/button";
import { motion } from "framer-motion";

const Home = () => {
  const whatsappNumber = "201023812306";

  const downloadFile = () => {
    window.open("/Menna Bahgat (frontend developer) pdf.pdf", "_blank");
  };

  return (
    <section
      id="home"
      className="flex mt-13 flex-col md:flex-row items-center justify-between text-white p-6 md:p-12 space-y-6 md:space-y-0 md:space-x-12 min-h-screen"
    >
      
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center md:text-left"
      >

        <h1 className="text-3xl md:text-5xl font-bold mb-4">Hi, I&apos;m Menna</h1>
        <p className="text-base md:text-lg leading-relaxed mb-6">
          I’m a passionate Front-End Developer with experience in building responsive and interactive web applications using React, Next.js, and TailwindCSS. I enjoy turning creative designs into clean, functional, and user-friendly websites. I’m always eager to learn new technologies and improve my skills to deliver high-quality digital experiences.
        </p>

        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 w-full">
            <Button
                label="Download CV"
                icon="pi pi-download"
                className="download-btn w-full sm:w-auto"
                onClick={downloadFile}
            />
            <Button
                label="Contact Me"
                icon="pi pi-whatsapp"
                className="contact-btn w-full sm:w-auto"
                onClick={() =>
                window.open(`https://wa.me/${whatsappNumber}`, "_blank")
                }
            />
        </div>

      </motion.div>

      <motion.div 
  initial={{ opacity: 0, x: 30 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
  className="flex-1 flex justify-center md:justify-end mt-6 md:mt-0"
>

        <Image
          src="/لقطة_شاشة_2026-02-08_235046-removebg-preview.png"
          width={400}
          height={400}
          alt="home"
          className="rounded-lg object-contain"
        />
      </motion.div>
    </section>
  );
};

export default Home;
