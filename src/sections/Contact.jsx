import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Verify form exists
    if (!form.current) {
        console.error("Form reference issue");
        setLoading(false);
        return;
    }

    console.log("Sending email with:", {
       service: 'service_jp4u4en',
       template: 'template_rnv5ba7',
       key: 'Sv4HpugcY4vrjEaLc'
    });

    emailjs
      .sendForm(
        'service_jp4u4en',
        'template_rnv5ba7',
        form.current,
        {
          publicKey: 'Sv4HpugcY4vrjEaLc',
        }
      )
      .then(
        () => {
          setLoading(false);
          alert('Thank you. I will get back to you as soon as possible.');
          setFormData({
            name: '',
            email: '',
            message: ''
          });
        },
        (error) => {
          setLoading(false);
          console.error('EmailJS Error:', error);
          alert(`Failed to send: ${error.text || 'Check console'}`);
        }
      );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <footer id="contact" className="bg-secondary/50 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Connect</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
              I'm currently open to new opportunities and collaborations. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-gray-300">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">📧</span>
                <span>maniawan335@gmail.com</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-300">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">📱</span>
                <span>+92 3190927937</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-300">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">📍</span>
                <span>Islamabad, Pakistan</span>
              </div>
            </div>
          </div>

          <form ref={form} onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-primary border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-primary border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-primary border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-500"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Abdur Rehman. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://github.com/maniawan335-pixel" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/abdur-rehman-2020ba2bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
