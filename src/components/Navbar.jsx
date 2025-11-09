import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-space-black/90 backdrop-blur-md py-2' : 'py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          <motion.div
            className="text-2xl font-orbitron font-bold text-gradient"
            whileHover={{ scale: 1.05 }}
          >
            Abhinaw Ojha
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-neon-blue transition-colors duration-300 relative group"
                whileHover={{ y: -2 }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
            
            <div className="flex space-x-4 ml-6">
              <motion.a
                href="https://github.com/Abhinaw24"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 rounded-full glow-effect hover:bg-neon-blue/10 transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/abhinaw-ojha-4868642b2/?originalSubdomain=in"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 rounded-full glow-effect hover:bg-neon-blue/10 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg glow-effect"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 w-full bg-space-gray/95 backdrop-blur-md border-t border-neon-blue/20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-6 py-2 text-white hover:text-neon-blue hover:bg-neon-blue/10 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex space-x-4 px-6 pt-4">
                <a href="https://github.com/Abhinaw24" className="p-2">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/abhinaw-ojha-4868642b2/?originalSubdomain=in" className="p-2">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:abhinawojha2410@gmail.com" className="p-2">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;