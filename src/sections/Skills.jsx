import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiTailwindcss, SiDjango, SiPostgresql, SiMongodb, SiTensorflow, SiPytorch, SiOpencv, SiOpenai } from 'react-icons/si';
import { BiBrain, BiGitBranch, BiCloud } from 'react-icons/bi';
import { BsCpu } from 'react-icons/bs';

const skillCategories = [
  {
    title: "AI / Machine Learning",
    color: "text-purple-400",
    glow: "shadow-[0_0_30px_rgba(168,85,247,0.4)] border-purple-500/30",
    line: "from-purple-500/50",
    skills: [
      { name: "TensorFlow / PyTorch", icon: <SiTensorflow />, descriptor: "Deep Learning Models" },
      { name: "OpenCV", icon: <SiOpencv />, descriptor: "Computer Vision Pipelines" },
      { name: "Convolutional Neural Networks", icon: <BiBrain />, descriptor: "Image Classification" },
      { name: "LLM / GenAI Integration", icon: <SiOpenai />, descriptor: "OpenAI & Replicate APIs" },
    ]
  },
  {
    title: "Full Stack Development",
    color: "text-blue-400",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.4)] border-blue-500/30",
    line: "from-blue-500/50",
    skills: [
      { name: "Python & Django", icon: <SiDjango />, descriptor: "Robust Backend Architecture" },
      { name: "React.js", icon: <FaReact />, descriptor: "Dynamic Frontend UIs" },
      { name: "REST APIs", icon: <BsCpu />, descriptor: "Scalable Microservices" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, descriptor: "Responsive Interface Design" },
    ]
  },
  {
    title: "Data & Deployment",
    color: "text-emerald-400",
    glow: "shadow-[0_0_30px_rgba(52,211,153,0.4)] border-emerald-500/30",
    line: "from-emerald-500/50",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql />, descriptor: "Relational Database Design" },
      { name: "MongoDB", icon: <SiMongodb />, descriptor: "NoSQL Data Modeling" },
      { name: "Git & Version Control", icon: <BiGitBranch />, descriptor: "Collaborative Workflows" },
      { name: "Cloud Deployment", icon: <BiCloud />, descriptor: "Production Infrastructure" },
    ]
  }
];

export const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 250, damping: 20 } }
  };

  return (
    <section id="skills" className="py-12 relative overflow-hidden bg-primary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-3 font-display">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mt-2"></div>
          <p className="text-gray-400 text-base mt-4 font-light max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications and intelligent systems.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="relative">
              <h3 className={`text-xl font-display font-semibold mb-4 text-center md:text-left ${category.color} tracking-wide flex items-center justify-center md:justify-start gap-3`}>
                {category.title}
                <div className={`h-px bg-gradient-to-r ${category.line} to-transparent flex-grow max-w-xs hidden md:block`}></div>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, sIdx) => (
                  <motion.div 
                    key={sIdx}
                    whileHover={{ scale: 1.03, y: -3 }}
                    className={`glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white/10 border border-white/5 hover:${category.glow} group`}
                  >
                    <div className={`text-3xl mb-3 ${category.color} transition-transform duration-300 group-hover:scale-115 drop-shadow-md`}>
                      {skill.icon}
                    </div>
                    <span className="text-gray-200 font-semibold text-sm font-display tracking-wide mb-1">
                      {skill.name}
                    </span>
                    <span className="text-gray-500 font-light text-xs">
                      {skill.descriptor}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
