import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Rocket } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-space-gray/80 border-t border-neon-blue/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo and Description */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <Rocket className="text-neon-blue" size={24} />
              <span className="text-xl font-orbitron font-bold text-gradient">
                Abhinaw Ojha
              </span>
            </div>
            <p className="text-gray-400 max-w-md">
              
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-orbitron mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-6">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-neon-blue transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-white font-orbitron mb-4">Connect With Me</h4>
            <div className="flex justify-center md:justify-end gap-4">
              <motion.a
                href="[Your GitHub URL]"
                className="p-3 rounded-full bg-neon-blue/10 text-neon-blue glow-effect hover:bg-neon-blue/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="[Your LinkedIn URL]"
                className="p-3 rounded-full bg-neon-blue/10 text-neon-blue glow-effect hover:bg-neon-blue/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="mailto:[Your Email Address]"
                className="p-3 rounded-full bg-neon-blue/10 text-neon-blue glow-effect hover:bg-neon-blue/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          className="border-t border-neon-blue/20 mt-8 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-400">
            © {currentYear} Abhinaw Ojha. Made with ❤️ and ☕
          </p>
          <p className="text-gray-500 text-sm mt-2">
            
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;