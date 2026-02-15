"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <section 
      id="about"
      className="flex flex-col md:flex-row items-center justify-between  p-6 md:p-12 gap-8 text-white overflow-hidden"
    >
      
      <motion.div
        className="flex-1 text-center md:text-left order-1 md:order-2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: "orange" }}
        >
          About Me
        </h1>

        <p className="text-base md:text-lg leading-relaxed mb-4">
          Hello! I’m Menna, a dedicated Front-End Developer with a strong passion
          for creating responsive and interactive web applications. Over the past
          few years, I have worked on multiple projects using React, Next.js,
          TailwindCSS, and other modern web technologies.
        </p>

        <p className="text-base md:text-lg leading-relaxed mb-4">
          I specialize in building clean and maintainable code, optimizing
          performance, and ensuring that websites are fully responsive across
          devices.
        </p>

        <p className="text-base md:text-lg leading-relaxed">
          Outside of coding, I love exploring new technologies, improving my
          skills, and contributing to the developer community.
        </p>
      </motion.div>

      <motion.div
        className="flex-1 flex justify-center md:justify-start order-2 md:order-1"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/Gemini_Generated_Image_gkieg5gkieg5gkie-removebg-preview.png"
          width={400}
          height={400}
          alt="Menna"
          className="rounded-lg object-contain"
        />
      </motion.div>
    </section>
  );
};

export default AboutMe;
