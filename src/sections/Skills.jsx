import React from 'react';
import { FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, FaPython, FaPhp } from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io';
import { SiTailwindcss, SiExpress, SiDjango, SiFlask, SiMysql, SiMongodb, SiFirebase, SiPostgresql } from 'react-icons/si';
import { BiBrain } from 'react-icons/bi';
import { BsCpu, BsEye } from 'react-icons/bs';

const skills = [
  { name: "Deep Learning", icon: <BiBrain />, color: "bg-purple-600" },
  { name: "Machine Learning", icon: <BsCpu />, color: "bg-blue-600" },
  { name: "Computer Vision", icon: <BsEye />, color: "bg-violet-600" },
  { name: "HTML", icon: <FaHtml5 />, color: "bg-orange-500" },
  { name: "CSS", icon: <FaCss3Alt />, color: "bg-blue-500" },
  { name: "JavaScript", icon: <IoLogoJavascript />, color: "bg-yellow-500" },
  { name: "React", icon: <FaReact />, color: "bg-cyan-500" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "bg-cyan-600" },
  { name: "Bootstrap", icon: <FaBootstrap />, color: "bg-purple-700" },
  { name: "Node.js", icon: <FaNodeJs />, color: "bg-green-600" },
  { name: "Express.js", icon: <SiExpress />, color: "bg-gray-600" },
  { name: "Python", icon: <FaPython />, color: "bg-blue-400" },
  { name: "Django", icon: <SiDjango />, color: "bg-green-800" },
  { name: "Flask", icon: <SiFlask />, color: "bg-gray-700" },
  { name: "PHP", icon: <FaPhp />, color: "bg-indigo-600" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "bg-blue-700" },
  { name: "MySQL", icon: <SiMysql />, color: "bg-blue-500" },
  { name: "MongoDB", icon: <SiMongodb />, color: "bg-green-500" },
  { name: "Firebase", icon: <SiFirebase />, color: "bg-yellow-600" },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 relative bg-primary">
        {/* Background gradient */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/50 to-primary/80 z-0"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className={`${skill.color} p-4 rounded-xl flex flex-col items-center justify-center w-32 h-32 hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-2xl cursor-pointer`}
            >
              <div className="text-4xl text-white mb-2">
                {skill.icon}
              </div>
              <span className="text-white font-medium text-xs text-center">{skill.name}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
                And continuously learning more... <span className="animate-bounce">🚀</span>
            </p>
        </div>
      </div>
    </section>
  );
};
