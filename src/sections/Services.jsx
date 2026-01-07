import React from 'react';
import { FaLaptopCode, FaServer, FaCogs, FaBug, FaBullhorn } from 'react-icons/fa';
import { BiBrain } from 'react-icons/bi';

const services = [
  {
    title: "Frontend Web Development",
    description: "Creating responsive, interactive, and visually stunning user interfaces using modern frameworks like React and Tailwind CSS.",
    icon: <FaLaptopCode />,
    color: "text-blue-400"
  },
  {
    title: "Backend Web Development",
    description: "Building robust, scalable server-side applications and RESTful APIs using Node.js, Express, and Python.",
    icon: <FaServer />,
    color: "text-green-500"
  },
  {
    title: "AI Model Development",
    description: "Designing and training custom machine learning and deep learning models to solve complex data-driven problems.",
    icon: <BiBrain />,
    color: "text-purple-500"
  },
  {
    title: "AI Integration",
    description: "Seamlessly integrating AI capabilities into existing web and software applications to enhance functionality and user experience.",
    icon: <FaCogs />,
    color: "text-pink-500"
  },
  {
    title: "Software Testing",
    description: "Ensuring software quality and reliability through comprehensive manual and automated testing strategies.",
    icon: <FaBug />,
    color: "text-red-400"
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 relative bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          My <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Services</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col items-center text-center hover:-translate-y-2 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-2rem)] max-w-sm"
            >
              <div className={`text-5xl mb-6 ${service.color} bg-white/5 w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
