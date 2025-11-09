import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" ref={ref} className="py-20 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-4 text-gradient"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>
        
        <motion.p
          className="text-gray-400 text-center mb-12 text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Ready to bring your ideas to life? Let's create something amazing together.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-orbitron text-neon-blue mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm always interested in new opportunities, whether it's a freelance project, 
                collaboration, or just a friendly chat about space and technology.
              </p>
            </div>

            <div className="space-y-6">
              <motion.a
                href="mailto:abhinawojha2410@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-space-gray/50 glow-effect hover:glow-effect-hover transition-all duration-300 group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 rounded-full bg-neon-blue/20 text-neon-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-semibold">abhinawojha2410@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="https://github.com/Abhinaw24"
                className="flex items-center gap-4 p-4 rounded-xl bg-space-gray/50 glow-effect hover:glow-effect-hover transition-all duration-300 group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 rounded-full bg-neon-blue/20 text-neon-blue">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">GitHub</p>
                  <p className="text-white font-semibold">github.com/Abhinaw24</p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/abhinaw-ojha-4868642b2/?originalSubdomain=in"
                className="flex items-center gap-4 p-4 rounded-xl bg-space-gray/50 glow-effect hover:glow-effect-hover transition-all duration-300 group"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 rounded-full bg-neon-blue/20 text-neon-blue">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">LinkedIn</p>
                  <p className="text-white font-semibold">linkedin.com/in/Abhinaw Ojha</p>
                </div>
              </motion.a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-space-gray/50">
                <div className="p-3 rounded-full bg-neon-blue/20 text-neon-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-semibold">Velllore, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          
          {/* Right side - Formspree Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <form
              action="https://formspree.io/f/myzlgngq" // <-- your Formspree endpoint
              method="POST"
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-space-gray/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:glow-effect transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-space-gray/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:glow-effect transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  placeholder="Tell me about your project or just say hello!"
                  className="w-full px-4 py-3 bg-space-gray/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:glow-effect transition-all duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-neon-blue to-purple-glow text-space-black font-bold rounded-lg flex items-center justify-center gap-2 glow-effect hover:scale-105 transition-transform duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;