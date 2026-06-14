import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { IoCloseOutline } from 'react-icons/io5';

// Import images for Project 1
import p1_dash from '../assets/P1/p dash.png';
import p1_ai_d from '../assets/P1/p ai d.png';
import p1_ai_d_r from '../assets/P1/p ai d r.png';
import p1_video_call from '../assets/P1/video call.jpeg';
import p1_fvn from '../assets/P1/p fvn.png';
import p1_his from '../assets/P1/p his.png';
import p1_admin from '../assets/P1/admin.png';

// Import images for Project 2
import p2_detected from '../assets/P2/detected.png';
import p2_marked from '../assets/P2/marked.png';
import p2_screen from '../assets/P2/simple screen.png';

// Import images for Project 3
import p3_hero from '../assets/P3/hero image.jpg';
import p3_working from '../assets/P3/working.jpg';
import p3_third from '../assets/P3/third.jpg';
import p3_prompt from '../assets/P3/prompt.png';
import p3_result from '../assets/P3/result.png';
import p3_login from '../assets/P3/login.png';

// Import images for Project 4
import p4_1 from '../assets/P4/1.png';
import p4_2 from '../assets/P4/2.png';
import p4_3 from '../assets/P4/3.png';

const projects = [
  {
    title: "SKIN INTEL PET CARE AI - AI POWERED HEALTHCARE PLATFORM",
    description: "Architected a CNN-based image classification system to diagnose canine skin conditions from user-uploaded images. Integrated the model into a full-stack Django and React application, delivering real-time diagnostic results and streamlining veterinary consultations.",
    tags: ["React.js", "Tailwind CSS", "Django", "PostgreSQL", "CNN model", "Agora SDK", "Safepay"],
    images: [p1_dash, p1_ai_d, p1_ai_d_r, p1_video_call, p1_fvn, p1_his, p1_admin],
    longDescription: "A comprehensive digital pet healthcare platform designed to automate dermatology diagnostics. The core consists of a deep learning CNN model capable of identifying pet skin diseases with high accuracy. The platform connects pet owners and veterinary professionals via live Agora video calling and chat functionality, featuring integrated secure payment processing via Safepay."
  },
  {
    title: "FACE DETECTION BASED ATTENDANCE SYSTEM",
    description: "Engineered a real-time biometric tracking system utilizing OpenCV and custom facial encoding algorithms. Synced recognition events directly to a centralized database, eliminating manual roll calls and ensuring unforgeable attendance records.",
    tags: ["OpenCV", "Python", "Face Recognition library", "Firebase"],
    images: [p2_screen, p2_detected, p2_marked],
    longDescription: "An automated classroom or workplace attendance tracking application. By leverage OpenCV and the face_recognition library, it captures and maps unique facial features in real-time, instantly logging matches to a Firebase Realtime Database for zero-friction verification."
  },
  {
    title: "IMAGIFY - TEXT TO IMAGE CONVERTER",
    description: "Built a comprehensive MERN-stack web application interfacing with OpenAI and Replicate APIs to generate images from complex text prompts. Handled end-to-end state management, secure user authentication, and optimized database storage for generated assets.",
    tags: ["React.js", "Tailwind CSS", "MongoDB", "Node.js", "Express.js", "Gemini API", "Stripe"],
    images: [p3_hero, p3_working, p3_third, p3_prompt, p3_result, p3_login],
    demoLink: "https://youtu.be/LEMyJxr4NVU?si=eofVVOQKNcdJxqYR",
    longDescription: "A modern full-stack generative AI SaaS application enabling users to convert descriptive prompts into high-definition digital art. Integrates Gemini API for state-of-the-art image synthesis, manages secure user accounts and transactions with Stripe, and tracks assets using a robust MongoDB database."
  },
  {
    title: "CAIRO - RAG-BASED AI VIRTUAL ASSISTANT",
    description: "CAIRO is a RAG-based AI virtual assistant built for MA Technologia. Powered by LangChain and Groq, it acts as a 24/7 virtual receptionist — answering client queries, explaining services, and guiding visitors automatically using a custom knowledge base and vector database.",
    tags: ["Python", "RAG", "LangChain", "Groq", "Vector Database", "Streamlit"],
    images: [p4_1, p4_2, p4_3],
    demoLink: "https://youtube.com/shorts/TxZ0FGxfZO8?feature=share",
    longDescription: "CAIRO is a RAG-based AI virtual assistant built for MA Technologia, serving as a 24/7 virtual receptionist that handles client queries, explains services, and guides visitors automatically. It retrieves answers directly from the agency's knowledge base using vector search, ensuring accurate and grounded responses. Built with LangChain and Groq, it supports multi-turn conversations in both English and Urdu with a custom dark-themed UI matching MA Technologia's brand."
  }
];

const ProjectCard = ({ project, onViewDetails }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const projectImages = project.images || [];
  const hasMultipleImages = projectImages.length > 1;

  const [dragStartX, setDragStartX] = useState(null);
  const [dragStartY, setDragStartY] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const nextImage = (e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
  };

  const prevImage = (e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Only allow left clicks
    setDragStartX(e.clientX);
    setDragStartY(e.clientY);
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (dragStartX !== null) {
      const diffX = Math.abs(e.clientX - dragStartX);
      const diffY = Math.abs(e.clientY - dragStartY);
      if (diffX > 8 || diffY > 8) {
        setIsDragging(true);
      }
    }
  };

  const handleMouseUp = (e) => {
    if (dragStartX !== null) {
      const diffX = e.clientX - dragStartX;
      if (isDragging && hasMultipleImages) {
        if (diffX > 40) {
          prevImage();
        } else if (diffX < -40) {
          nextImage();
        }
      }
    }
    setDragStartX(null);
    setDragStartY(null);
    setTimeout(() => {
      setIsDragging(false);
    }, 50);
  };

  const handleMouseLeave = () => {
    setDragStartX(null);
    setDragStartY(null);
    setTimeout(() => {
      setIsDragging(false);
    }, 50);
  };

  const handleTouchStart = (e) => {
    setDragStartX(e.touches[0].clientX);
    setDragStartY(e.touches[0].clientY);
    setIsDragging(false);
  };

  const handleTouchMove = (e) => {
    if (dragStartX !== null) {
      const diffX = Math.abs(e.touches[0].clientX - dragStartX);
      const diffY = Math.abs(e.touches[0].clientY - dragStartY);
      if (diffX > 8 || diffY > 8) {
        setIsDragging(true);
      }
    }
  };

  const handleTouchEnd = (e) => {
    if (dragStartX !== null) {
      const diffX = e.changedTouches[0].clientX - dragStartX;
      if (isDragging && hasMultipleImages) {
        if (diffX > 40) {
          prevImage();
        } else if (diffX < -40) {
          nextImage();
        }
      }
    }
    setDragStartX(null);
    setDragStartY(null);
    setTimeout(() => {
      setIsDragging(false);
    }, 50);
  };

  const handleCardClick = (e) => {
    if (isDragging) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onViewDetails(project);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={handleCardClick}
      className="group rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col h-full bg-primary/40 relative cursor-pointer"
    >
      {/* Animated glowing border effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>

      {/* Image Container */}
      <div className="p-4 relative z-10"> 
        <div 
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="relative overflow-hidden h-56 w-full rounded-2xl group/image bg-black border border-white/10 select-none cursor-grab active:cursor-grabbing"
        >
          
          {/* Color Overlay that fades on hover */}
          <div className="absolute inset-0 bg-purple-900/40 mix-blend-overlay opacity-100 group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none"></div>

          {/* Sliding Track */}
          <div 
            className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none"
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
                  className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 transition-all duration-500 pointer-events-none"
                  draggable="false"
                />
              </div>
            ))}
          </div>
          
          {/* Slideshow Controls */}
          {hasMultipleImages && (
            <>
              <button 
                onClick={prevImage}
                onMouseDown={(e) => e.stopPropagation()}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover/image:opacity-100 transition-all duration-300 backdrop-blur-md z-20 hover:scale-110"
              >
                <IoIosArrowBack size={18} />
              </button>
              <button 
                onClick={nextImage}
                onMouseDown={(e) => e.stopPropagation()}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover/image:opacity-100 transition-all duration-300 backdrop-blur-md z-20 hover:scale-110"
              >
                <IoIosArrowForward size={18} />
              </button>
              
              {/* Dots Indicator */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {projectImages.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentImageIndex ? 'bg-purple-500 w-4' : 'bg-white/40 w-1.5'}`}
                  ></div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10">
        <h3 className="text-xl font-bold mb-4 font-display tracking-wide text-white group-hover:text-purple-400 transition-colors line-clamp-2">{project.title}</h3>
        <p className="text-gray-400 mb-6 text-sm leading-relaxed flex-grow font-light">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10 font-medium tracking-wide">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-400 border border-white/10 font-medium tracking-wide">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>

        <div className="inline-flex items-center text-sm font-semibold text-white mt-auto group/link">
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent group-hover/link:from-purple-300 group-hover/link:to-blue-300 transition-all">
            View Details
          </span>
          <motion.span 
            className="ml-2 text-blue-400"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            →
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [modalDragStartX, setModalDragStartX] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const handleOpenDetails = (project) => {
    setSelectedProject(project);
    setModalImageIndex(0);
  };

  const handleCloseDetails = () => {
    setSelectedProject(null);
  };

  const handleModalTouchStart = (e) => {
    setModalDragStartX(e.touches[0].clientX);
  };

  const handleModalTouchEnd = (e) => {
    if (modalDragStartX === null || !selectedProject) return;
    const diffX = e.changedTouches[0].clientX - modalDragStartX;
    if (diffX > 45) {
      // Swipe right -> prev image
      setModalImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    } else if (diffX < -45) {
      // Swipe left -> next image
      setModalImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
    setModalDragStartX(null);
  };

  const handleModalMouseDown = (e) => {
    if (e.button !== 0) return;
    setModalDragStartX(e.clientX);
  };

  const handleModalMouseUp = (e) => {
    if (modalDragStartX === null || !selectedProject) return;
    const diffX = e.clientX - modalDragStartX;
    if (diffX > 45) {
      setModalImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    } else if (diffX < -45) {
      setModalImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
    setModalDragStartX(null);
  };

  const handleModalMouseLeave = () => {
    setModalDragStartX(null);
  };

  return (
    <section id="projects" className="py-24 bg-primary relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mt-4"></div>
          <p className="text-gray-400 text-lg mt-6 font-light max-w-2xl mx-auto">
            A showcase of my recent projects, demonstrating expertise in full-stack engineering and deep learning integration.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} onViewDetails={handleOpenDetails} />
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetails}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative bg-secondary border border-white/10 max-w-5xl w-full rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh] z-50"
            >
              {/* Close Button */}
              <button 
                onClick={handleCloseDetails}
                className="absolute top-4 right-4 text-gray-400 hover:text-white hover:scale-110 transition-all p-2 rounded-full bg-white/5 border border-white/10 z-50"
              >
                <IoCloseOutline size={26} />
              </button>

              {/* Left Side: Big Image Carousel */}
              <div className="w-full lg:w-3/5 bg-black/30 relative flex flex-col justify-center min-h-[300px] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-white/10 p-6">
                <div 
                  onTouchStart={handleModalTouchStart}
                  onTouchEnd={handleModalTouchEnd}
                  onMouseDown={handleModalMouseDown}
                  onMouseUp={handleModalMouseUp}
                  onMouseLeave={handleModalMouseLeave}
                  className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-white/10 select-none cursor-grab active:cursor-grabbing"
                >
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={modalImageIndex}
                      src={selectedProject.images[modalImageIndex]} 
                      alt={`${selectedProject.title} view`} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="max-h-full max-w-full object-contain absolute pointer-events-none"
                      draggable="false"
                    />
                  </AnimatePresence>
                  
                  {selectedProject.images.length > 1 && (
                    <>
                      <button 
                        onClick={() => setModalImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length)}
                        onMouseDown={(e) => e.stopPropagation()}
                        className="absolute left-4 bg-black/60 hover:bg-black/90 text-white p-2.5 rounded-full backdrop-blur-md border border-white/10 hover:scale-105 transition-all z-10"
                      >
                        <IoIosArrowBack size={20} />
                      </button>
                      <button 
                        onClick={() => setModalImageIndex((prev) => (prev + 1) % selectedProject.images.length)}
                        onMouseDown={(e) => e.stopPropagation()}
                        className="absolute right-4 bg-black/60 hover:bg-black/90 text-white p-2.5 rounded-full backdrop-blur-md border border-white/10 hover:scale-105 transition-all z-10"
                      >
                        <IoIosArrowForward size={20} />
                      </button>
                    </>
                  )}
                </div>
                
                {/* Thumbnails indicator */}
                {selectedProject.images.length > 1 && (
                  <div className="flex gap-2 justify-center mt-4 overflow-x-auto py-1">
                    {selectedProject.images.map((src, idx) => (
                      <button
                        key={idx}
                        onClick={() => setModalImageIndex(idx)}
                        className={`w-16 h-10 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${idx === modalImageIndex ? 'border-purple-500 scale-105' : 'border-white/10 opacity-65 hover:opacity-100'}`}
                      >
                        <img src={src} className="w-full h-full object-cover" alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Side: Information / Details */}
              <div className="w-full lg:w-2/5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-[90vh]">
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-display text-white leading-tight">
                    {selectedProject.title}
                  </h3>
                  <div className="h-0.5 w-12 bg-purple-500 rounded-full mb-6"></div>
                  
                  <h4 className="text-sm font-semibold tracking-wider uppercase text-purple-400 mb-2">Description</h4>
                  <p className="text-gray-300 leading-relaxed font-light text-sm md:text-base mb-6">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>

                  <h4 className="text-sm font-semibold tracking-wider uppercase text-purple-400 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="text-xs px-3.5 py-2 rounded-xl bg-white/5 text-gray-200 border border-white/10 font-medium tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.demoLink && (
                  <div className="pt-4 border-t border-white/10 mt-auto">
                    <a 
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-400 hover:to-blue-400 text-white font-bold tracking-wide hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                    >
                      See Demo
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
