import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section id="about" ref={ref} className="py-20 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-16 text-gradient"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
      <motion.div
  initial={{ opacity: 0, x: -50 }}
  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="relative mt-[10mm]"
>
  <div className="w-80 h-80 mx-auto relative flex items-center justify-center">
    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-purple-glow animate-spin-slow"></div>
    <div className="absolute inset-4 rounded-full bg-space-black flex items-center justify-center overflow-hidden">
      <motion.img
        src="/profile.jpg"
        alt="Abhinaw Ojha"
        className="w-full h-full object-cover object-[50%_25%] rounded-full border-4 border-neon-blue"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      />
    </div>
  </div>
</motion.div>



          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-orbitron text-neon-blue mb-4">
              Hello, I'm Abhinaw Ojha 👋
            </h3>
            
            <p className="text-gray-300 leading-relaxed">
              I am an engineer passionate about building intelligent hardware-driven solutions that solve real problems. My work spans autonomous drones, smart agriculture systems, wearable health monitors, and computer vision–based automation. I love taking ideas from concept to fully working prototypes—designing the electronics, coding the logic, integrating AI models, and refining usability. I strive to build projects that are practical, scalable, and impactful.
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Education</h4>
                <p className="text-gray-400">B.tech ECE - VIT, Vellore</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Interests</h4>
                <p className="text-gray-400">
                  Drones, Wearables, Smart Automation, Product Design, Agriculture
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {['Embedded Programming', 'Hardware Design', 'SQL', 'Python', 'AI/CV', 'IOT'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-neon-blue/10 text-neon-blue rounded-full text-sm border border-neon-blue/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;