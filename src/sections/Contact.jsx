import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

export const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!form.current) {
        setLoading(false);
        return;
    }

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
          setSuccess(true);
          setFormData({
            name: '',
            email: '',
            message: ''
          });
          setTimeout(() => setSuccess(false), 5000);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <footer id="contact" className="bg-primary pt-24 pb-10 relative overflow-hidden">
      {/* Top subtle border/gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Ready to Ship <span className="text-gradient">Your Next Product?</span>
            </h2>
            <p className="text-gray-400 mb-10 max-w-md leading-relaxed font-light text-lg">
              Currently accepting freelance contracts and exploring full-time engineering roles globally. Drop a message below and expect a response within 12 hours.
            </p>
            
            <div className="space-y-6">
              <motion.div whileHover={{ x: 5 }} className="flex items-center space-x-5 text-gray-300 group cursor-pointer w-fit">
                <span className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-xl group-hover:border-purple-500/30 transition-colors">📧</span>
                <span className="font-light group-hover:text-white transition-colors">maniawan335@gmail.com</span>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} className="flex items-center space-x-5 text-gray-300 group cursor-pointer w-fit">
                <span className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-xl group-hover:border-blue-500/30 transition-colors">📱</span>
                <span className="font-light group-hover:text-white transition-colors">+92 3190927937</span>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} className="flex items-center space-x-5 text-gray-300 group cursor-pointer w-fit">
                <span className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-xl group-hover:border-pink-500/30 transition-colors">📍</span>
                <span className="font-light group-hover:text-white transition-colors">Islamabad, Pakistan</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-3xl transform rotate-2"></div>
            <form ref={form} onSubmit={handleSubmit} className="relative glass-panel rounded-3xl p-8 space-y-6">
              
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/5 focus:border-purple-500/50 focus:bg-black/40 outline-none transition-all text-white placeholder-gray-500 font-light"
                  required
                />
              </div>
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/5 focus:border-purple-500/50 focus:bg-black/40 outline-none transition-all text-white placeholder-gray-500 font-light"
                  required
                />
              </div>
              <div className="relative group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-black/20 border border-white/5 focus:border-purple-500/50 focus:bg-black/40 outline-none transition-all text-white placeholder-gray-500 font-light resize-none"
                  required
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full px-8 py-4 rounded-xl bg-white text-primary font-bold tracking-wide hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : success ? 'Message Sent!' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-light"
        >
          <p>© {new Date().getFullYear()} Abdur Rehman. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="https://github.com/maniawan335-pixel" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-105 transition-all">GitHub</a>
            <a href="https://www.linkedin.com/in/abdur-rehman-2020ba2bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-105 transition-all">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
