import React from 'react';

const features = [
  {
    title: "Full-Stack Development",
    description: "Proficient in building modern web applications with React, Node.js, and PostgreSQL.",
    icon: "💻",
    color: "text-blue-500"
  },
  {
    title: "AI & Machine Learning",
    description: "Specializing in deep learning, computer vision, and practical AI implementations.",
    icon: "🤖",
    color: "text-purple-500"
  },
  {
    title: "Problem Solver",
    description: "Passionate about leveraging technology to create innovative solutions for complex challenges.",
    icon: "🚀",
    color: "text-orange-500"
  },
  {
    title: "Goal-Oriented",
    description: "Focused on delivering high-quality, user-centric solutions with attention to detail.",
    icon: "🎯",
    color: "text-green-500"
  },
  {
    title: "Fast Learner",
    description: "Quick to adapt to new technologies and frameworks, always staying current with industry trends.",
    icon: "⚡",
    color: "text-yellow-500"
  },
  {
    title: "Quality Focused",
    description: "Committed to writing clean, maintainable code following best practices and design patterns.",
    icon: "🎖️",
    color: "text-pink-500"
  }
];

export const About = () => {
  return (
    <section id="about" className="py-20 relative bg-primary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-purple-500">Me</span>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
        </h2>

        {/* Introduction Box */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-16 max-w-4xl mx-auto text-center shadow-lg">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I am a final-year <span className="text-blue-400 font-medium">Software Engineering student</span> with a disciplined, detail-oriented, and problem-solving mindset. I have a strong interest in web development and artificial intelligence, and I approach learning with consistency and curiosity. My academic background has provided a solid foundation in software design, data structures, and modern development practices, enabling me to understand both theoretical concepts and their practical implementation.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Through academic and personal projects, I have gained hands-on experience in building full-stack web applications and AI-powered systems, including facial recognition, image-based analysis, and API-driven platforms. I enjoy transforming ideas into functional solutions and continuously improving my technical skill set. I am actively seeking opportunities to apply my knowledge in real-world projects and contribute meaningfully to forward-thinking development teams.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-secondary/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 shadow-xl hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300 flex flex-col h-full group"
            >
              <div className={`w-12 h-12 rounded-full ${feature.color.replace('text', 'bg')}/10 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 text-white group-hover:text-purple-400 transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
