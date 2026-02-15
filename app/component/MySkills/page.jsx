import React from "react";
import SkillCard from "../SkillCard";

const skills = [
  { title: "React.js", description: "Building dynamic and reusable UI components with React for responsive web applications.", icon: "/skills/react.png", percentage: 80, color: "#61DBFB" },
  { title: "Next.js", description: "Creating fast, SEO-friendly, and server-side rendered web applications.", icon: "/skills/next2.png", percentage: 75, color: "white" },
  { title: "Tailwind CSS", description: "Designing fully responsive, modern, and utility-first interfaces efficiently using Tailwind.", icon: "/skills/tailwindcss.png", percentage: 95, color: "#61DBFB" },
  { title: "Bootstrap", description: "Building responsive and mobile-first websites with ready-to-use Bootstrap components.", icon: "/skills/bootstrap.png", percentage: 82, color: "#62109F" },
  { title: "JavaScript", description: "Implementing interactive features and logic in web applications using modern JavaScript (ES6+).", icon: "/skills/download (9).png", percentage: 73, color: "#F5AD18" },
  { title: "React Bootstrap", description: "Combining React components with Bootstrap styling for quick and responsive UI development.", icon: "/skills/reactbootstrap.png", percentage: 70, color: "#61DBFB" },
  { title: "Material Ui", description: "Creating sleek, modern, and accessible React interfaces using Material UI components.", icon: "/skills/materialui.png", percentage: 90, color: "#261CC1" },
  { title: "Primereact", description: "Building feature-rich UI components for React applications with PrimeReact library.", icon: "/skills/primereact.png", percentage: 100, color: "#61DBFB" },
  { title: "Git & Github", description: "Manage your code with Git for version control and GitHub for collaboration, repository hosting.", icon: "/skills/git,github.png", percentage: 75, color: "#CF4B00" },

];

const MySkills = () => {
  return (
    <section id="skills" className="pt-30" style={{width:"95%", margin:"auto"}}>
      <div>
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">My</span>{" "}
            <span style={{ color: "orange" }}>Skills</span>
          </h1>
          <p className="text-white">
            These are the technologies I work with to turn ideas into interactive and user-friendly digital experiences.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 justify-center mt-8">
          {skills.map((skill, index) => (
            <SkillCard key={skill.title} {...skill}/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkills;
