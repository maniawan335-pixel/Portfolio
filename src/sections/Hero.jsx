import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import resume from '../assets/CV - Abdur Rehman.pdf';

export const Hero = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const nameRevealVariants = {
    hidden: { clipPath: 'inset(0 100% 0 0)' },
    visible: { 
      clipPath: 'inset(0 0% 0 0)',
      transition: { duration: 0.8, ease: "easeInOut", delay: 0.3 }
    }
  };

  const photoVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut", delay: 0.3 }
    }
  };

  const floatingVariants = {
    floating: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-primary">
      {/* Background Subtle Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center md:text-left z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Availability Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-gray-300 text-sm font-medium tracking-wide">Available for opportunities</span>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-xl md:text-2xl text-gray-400 font-light mb-2">
              Hi, I'm
            </motion.h2>

            <motion.div variants={nameRevealVariants} initial="hidden" animate="visible">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
                <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent pb-2 pr-2">
                  Abdur Rehman
                </span>
              </h1>
            </motion.div>
            
            <motion.div variants={itemVariants} className="mb-12 text-xl md:text-2xl text-gray-300 font-light max-w-2xl">
              <div className="h-8 mb-2">
                <TypeAnimation
                  sequence={[
                    'Software Engineering Graduate',
                    2000,
                    'Full Stack Web Developer',
                    2000,
                    'AI Developer',
                    2000,
                    'AI/ML Engineer',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-purple-400 font-semibold"
                />
              </div>
              <p className="mt-6 text-base md:text-lg text-gray-400 font-light leading-relaxed">
                Bridging the gap between complex machine learning models and scalable web infrastructure. Delivering end-to-end AI products from concept to deployment.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-5 justify-center md:justify-start mt-8">
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-primary font-bold hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                View Projects
              </a>
              <a 
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white font-medium transition-all hover:border-white/40"
              >
                View Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <div className="flex-1 relative w-full max-w-lg flex justify-center mt-12 md:mt-0">
            {/* Glowing Aura behind photo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-blue-600/40 blur-[80px] rounded-full w-3/4 h-3/4 m-auto"></div>
            
            <motion.div
              variants={photoVariants}
              initial="hidden"
              animate="visible"
              className="relative w-full aspect-[4/5] max-w-sm"
            >
              <motion.div 
                variants={floatingVariants}
                animate="floating"
                className="w-full h-full"
              >
                {/* Organic shape mask */}
                <div 
                  className="w-full h-full overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl"
                  style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
                >
                  <img 
                    src="/Profile.jpeg" 
                    alt="Abdur Rehman" 
                    className="w-full h-full object-cover scale-110"
                    style={{ objectPosition: 'center 20%' }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
