import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaServer, FaCogs, FaDatabase, FaRobot } from 'react-icons/fa';
import { BiBrain } from 'react-icons/bi';

const services = [
  {
    title: "AI Powered Web App Development",
    description: "Integrate custom machine learning models directly into functional web platforms. You get a cohesive product where the AI backend communicates seamlessly with a modern, responsive frontend.",
    icon: <FaLaptopCode />,
    gradient: "from-blue-500 to-cyan-400",
    iconColor: "text-blue-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] hover:border-blue-500/30"
  },
  {
    title: "Custom Website Development",
    description: "Design and build bespoke web portals tailored to your specific business requirements. You receive a responsive, secure, and highly optimized web platform.",
    icon: <FaCogs />,
    gradient: "from-green-500 to-emerald-400",
    iconColor: "text-emerald-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(52,211,153,0.3)] hover:border-green-500/30"
  },
  {
    title: "SaaS Development",
    description: "Construct modern Software-as-a-Service platforms from scratch. You get complete architectures with secure subscription models, databases, and multi-tenant logic.",
    icon: <FaServer />,
    gradient: "from-purple-500 to-pink-500",
    iconColor: "text-purple-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(192,132,252,0.3)] hover:border-purple-500/30"
  },
  {
    title: "AI/ML Model Development",
    description: "Architect and train custom deep learning models and neural networks. You receive high-performance predictive systems, computer vision pipelines, or NLP engines.",
    icon: <BiBrain />,
    gradient: "from-orange-500 to-red-500",
    iconColor: "text-orange-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(248,113,113,0.3)] hover:border-orange-500/30"
  },
  {
    title: "Chatbot Development",
    description: "Design and deploy intelligent chatbots and virtual assistants. Integrate conversational AI to automate customer service, sales, and user engagement workflows.",
    icon: <FaRobot />,
    gradient: "from-rose-500 to-pink-600",
    iconColor: "text-rose-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(244,63,94,0.3)] hover:border-rose-500/30"
  },
  {
    title: "Backend Development",
    description: "Engineer secure, reliable, and scalable server-side systems and RESTful APIs. You receive optimized databases, robust logic, and secure authentication layers.",
    icon: <FaDatabase />,
    gradient: "from-blue-600 to-indigo-500",
    iconColor: "text-indigo-400",
    glowColor: "group-hover:shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:border-blue-600/30"
  },
];

export const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-primary/50">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
              My <span className="text-gradient">Services</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mt-4"></div>
            <p className="text-gray-400 text-lg mt-6 font-light max-w-2xl mx-auto">
              Delivering end-to-end solutions combining modern web development with advanced artificial intelligence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className={`glass-panel rounded-3xl p-8 group relative overflow-hidden transition-all duration-500 border border-white/5 hover:border-white/10 ${service.glowColor}`}
              >
                {/* Background Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl mb-6 shadow-inner relative overflow-hidden group-hover:scale-110 transition-transform duration-500`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20`}></div>
                    <span className={`relative z-10 ${service.iconColor}`}>
                      {service.icon}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 font-display tracking-wide text-gray-100 group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
