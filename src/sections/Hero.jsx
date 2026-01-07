import React from 'react';
import resume from '../assets/CV - Abdur Rehman.pdf';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
              <span className="text-accent text-sm font-medium">✨ Available for opportunities</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Abdur Rehman
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Software Engineering Student | Web Developer | AI & ML Enthusiast. 
              Building the future with modern technologies.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-1"
              >
                View Projects
              </a>
              <a 
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white font-medium transition-all"
              >
                See Resume
              </a>
            </div>
          </div>

          {/* Image Section */}
          <div className="flex-1 relative w-full max-w-md">
            <div className="relative w-full aspect-square rounded-full md:rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-gradient-to-tr from-white/5 to-white/0 backdrop-blur-sm">
                <img 
                  src="/Profile.jpeg" 
                  alt="Abdur Rehman" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                />
            </div>
            
            {/* Decorative elements behind image */}
            <div className="absolute -z-10 top-4 right-4 w-full h-full rounded-full md:rounded-2xl border border-white/5 transform translate-x-4 translate-y-4"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
