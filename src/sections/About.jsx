import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Full Stack Web Developer",
    description: "Architecting responsive frontends and scalable, high-performance backend infrastructures.",
    icon: "💻",
    color: "from-blue-500/20 to-cyan-500/20 text-cyan-400"
  },
  {
    title: "AI/ML Engineer",
    description: "Designing, training, and deploying custom neural networks and machine learning models.",
    icon: "🤖",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400"
  },
  {
    title: "Chatbots Developer",
    description: "Building conversational interfaces, intelligent agents, and LLM-powered assistants.",
    icon: "💬",
    color: "from-orange-500/20 to-red-500/20 text-orange-400"
  },
  {
    title: "AI Automation Engineer",
    description: "Automating manual business workflows by integrating customized AI workflows.",
    icon: "⚙️",
    color: "from-green-500/20 to-emerald-500/20 text-green-400"
  },
  {
    title: "SaaS Developer",
    description: "Constructing multi-tenant web applications with secure billing and dashboard analytics.",
    icon: "🚀",
    color: "from-yellow-500/20 to-amber-500/20 text-yellow-400"
  },
  {
    title: "AI Developer",
    description: "Developing custom generative AI integrations and computer vision pipelines.",
    icon: "⚡",
    color: "from-pink-500/20 to-rose-500/20 text-pink-400"
  }
];

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-primary">
      {/* Background Decorative */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-b from-transparent via-purple-900/5 to-transparent -z-10 transform -skew-y-6"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Introduction Box */}
          <motion.div 
            variants={itemVariants}
            className="glass-panel rounded-3xl p-8 md:p-12 mb-20 max-w-4xl mx-auto relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6 font-light">
              I engineer AI-integrated web applications and scalable backend systems. My expertise bridges the gap between training complex machine learning models and deploying them into reliable, production-ready full-stack environments using Python, React, and Django. I focus on building intelligent solutions that solve concrete problems through clean architecture and optimized infrastructure.
            </p>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light">
              I have architected and shipped end-to-end products including SkinIntel (a CNN-based diagnostic tool), a facial recognition attendance system, and Imagify, an AI-powered SaaS. Currently developing an e-commerce platform, I am available for full-time roles and freelance contracts globally, bringing immediate technical impact to engineering teams.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-panel rounded-2xl p-8 relative overflow-hidden group border border-white/5 hover:border-purple-500/30 transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-20 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" style={{ backgroundImage: `linear-gradient(to bottom right, #a855f7, transparent)` }}></div>
                
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} border border-white/10 flex items-center justify-center text-2xl mb-6 shadow-inner`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-300 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
