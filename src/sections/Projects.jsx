import React, { useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

// Import images for Project 1
import p1_dashboard from '../assets/P1/dashboard.jpg';
import p1_diagnosis from '../assets/P1/ai diagnosis.jpg';
import p1_result from '../assets/P1/result.jpg';

// Import images for Project 2
import p2_detected from '../assets/P2/detected.png';
import p2_marked from '../assets/P2/marked.png';
import p2_screen from '../assets/P2/simple screen.png';

// Import images for Project 3
import p3_third from '../assets/P3/third.jpg';
import p3_working from '../assets/P3/working.jpg';
import p3_hero from '../assets/P3/hero image.jpg';

const projects = [
  {
    title: "Skin intel PetCare AI",
    description: "Developed an AI-powered web application to detect pet skin diseases using image-based analysis. The system integrates machine learning for disease prediction, veterinary consultations, and medical history management.",
    tags: ["Deep Learning", "Python", "React", "PostgreSQL"],
    link: "#",
    images: [p1_dashboard, p1_diagnosis, p1_result]
  },
  {
    title: "Face Detection Attendance System",
    description: "Developed a facial recognition attendance system using Python, OpenCV, and the face_recognition library to encode and match facial features, with Firebase used for real-time data storage and attendance management.",
    tags: ["Python", "OpenCV", "Firebase", "Face Recognition"],
    link: "#",
    images: [p2_screen, p2_detected, p2_marked]
  },
  {
    title: "Imagify",
    description: "A full MERN stack text-to-image converter web application that uses an external API to generate images from user prompts. Features a modern, responsive UI built with React and Tailwind CSS, and robust backend with Node.js and MongoDB.",
    tags: ["React", "Tailwind CSS", "MongoDB", "Express.js", "Node.js"],
    link: "#",
    images: [p3_hero, p3_working, p3_third]
  }
];

const ProjectCard = ({ project }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Normalize images to an array even if it's a single image property
  const projectImages = project.images || [project.image];
  const hasMultipleImages = projectImages.length > 1;

  const nextImage = (e) => {
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
  };

  return (
    <div className="group rounded-2xl overflow-hidden bg-primary border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col h-full">
      {/* Image Container with Padding (Margin from boundary) */}
      <div className="p-3"> 
        <div className="relative overflow-hidden h-48 w-full rounded-xl group/image bg-gray-900 border border-white/5">
          {/* Sliding Track */}
          <div 
            className="flex h-full transition-transform duration-500 ease-out"
            style={{ 
              width: `${projectImages.length * 100}%`, 
              transform: `translateX(-${currentImageIndex * (100 / projectImages.length)}%)` 
            }}
          >
            {projectImages.map((src, idx) => (
              <div 
                key={idx} 
                className="relative h-full flex-shrink-0"
                style={{ width: `${100 / projectImages.length}%` }}
              >
                <img 
                  src={src} 
                  alt={`${project.title} screenshot ${idx + 1}`} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-60 pointer-events-none"></div>
              </div>
            ))}
          </div>
          
          {/* Slideshow Controls */}
          {hasMultipleImages && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10"
              >
                <IoIosArrowBack size={18} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10"
              >
                <IoIosArrowForward size={18} />
              </button>
              
              {/* Dots Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
                {projectImages.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-white w-3' : 'bg-white/40'}`}
                  ></div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="text-gray-400 mb-4 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 rounded bg-white/5 text-gray-300 border border-white/5">
              {tag}
            </span>
          ))}
        </div>

        <a 
          href={project.link} 
          className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors mt-auto"
        >
          View Project <span className="ml-2">→</span>
        </a>
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          Featured <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
