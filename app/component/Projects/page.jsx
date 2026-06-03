"use client";
import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { motion } from "framer-motion";

const projects = [
  {
    title: "ERP system",
    desc: "A modern ERP system UI designed to streamline business operations, featuring intuitive dashboards, and a clean user experience built for efficiency and scalability.",
    tags: ["Next", "Tailwind CSS", "primereact"],
    image: "/Enova.png",
    codeLink: "https://github.com/Menna-Bahgat/Enova-system.git",
    demoLink: "https://enova-system.vercel.app/",
  },
  {
    title: "AI Mentor Platform",
    desc: "A modern UI design for an AI mentorship platform featuring a clean chat interface, authentication screens, and responsive layout.",
    tags: ["React", "CSS", "React Bootstrap"],
    image: "/adowise.png",
    codeLink: "https://github.com/Menna-Bahgat/adowise",
    demoLink: "https://adowise-c5te.vercel.app/",
  },
  {
    title: "Amazon E-Commerce Clone",
    desc: "A full-featured e-commerce web application inspired by Amazon, including product listings, authentication, shopping cart functionality, and responsive UI design.",
    tags: ["React", "React Bootstrap","CSS"],
    image: "/amazon.png",
    codeLink: "https://github.com/Menna-Bahgat/Amazon.git",
    demoLink: "https://amazon-bylc.vercel.app/",
  },
  {
    title: "Bistro Restaurant Website",
    desc: "A modern restaurant landing page featuring menu sections, smooth navigation, call-to-action buttons, and a fully responsive layout optimized for all devices.",
    tags: ["React", "React Bootstrap", "Material UI"],
    image: "/market.png",
    codeLink: "https://github.com/Menna-Bahgat/market.git",
    demoLink: "https://market-hsa1.vercel.app/",
  },
  {
    title: "STRYV Brand Landing Page",
    desc: "A stylish and minimal wear landing page showcasing dynamic hero sections, clean typography, and strong call-to-action design for brand engagement.",
    tags: ["HTML", "CSS"],
    image: "/stryve.png",
    codeLink: "https://github.com/Menna-Bahgat/stryv-store.io.git",
    demoLink: "https://stryvstore.github.io/STRYV/",
  },
  {
    title: "University Educational Platform",
    desc: "A responsive university website designed to highlight courses, academic programs, and institutional branding with a modern and professional interface.",
    tags: ["HTML", "CSS", "Bootstrap"],
    image: "/university.png",
    codeLink: "https://github.com/Menna-Bahgat/UNI.git",
    demoLink: "https://menna-bahgat.github.io/UNI/",
  },
  
];

const Projects = () => {
  return (
    <section
      id="Projects"
      className="pt-24 "
      style={{ width: "95%", margin: "auto" }}
    >
      {/* Title */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-white">My </span>
          <span  style={{color:"orange"}}>Projects</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl">
          A showcase of my recent work
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="rounded-2xl"
          >
            <div
              className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-white shadow-xl border border-slate-700 rounded-2xl overflow-hidden"
             
            >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-40 w-full object-cover"
                    
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-3">
                    <h3 className="text-xl font-semibold">
                        {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm">
                        {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, i) => (
                        <span
                            key={i}
                            className="text-xs bg-slate-700 px-3 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                        ))}
                    </div>

                    <div className="flex gap-3">
                        <Button
                            label="Code"
                            icon="pi pi-github"
                            className="p-button-secondary flex-1 h-10"
                            onClick={() => window.open(project.codeLink, "_blank")}
                        />
                        <Button
                            label="Demo"
                            icon="pi pi-external-link"
                            className="p-button-warning flex-1 h-10"
                            onClick={() => window.open(project.demoLink, "_blank")}
                        />
                    </div>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
