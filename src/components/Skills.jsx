import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const skills = [
    { name: 'Embedded Programming', level: 95, color: 'from-orange-400 to-pink-500' },
    { name: 'SQL', level: 90, color: 'from-yellow-400 to-yellow-600' },
    { name: 'IOT', level: 88, color: 'from-cyan-400 to-blue-500' },
    { name: 'Drone Integration', level: 85, color: 'from-green-400 to-green-600' },
    { name: 'Prototyping', level: 92, color: 'from-teal-400 to-cyan-500' },
    { name: 'AI/CV', level: 80, color: 'from-blue-400 to-blue-600' },
    { name: 'Python', level: 75, color: 'from-yellow-400 to-blue-500' },
    { name: 'HTML/CSS', level: 78, color: 'from-green-400 to-green-500' },
  ];

  return (
    <section id="skills" ref={ref} className="py-20 px-6 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-16 text-gradient"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Skills & Technologies
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-space-gray/50 rounded-xl p-6 glow-effect hover:glow-effect-hover transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-semibold">{skill.name}</span>
                <span className="text-neon-blue font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div
                  className={`h-3 rounded-full bg-gradient-to-r ${skill.color}`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.1 + 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-orbitron text-neon-blue mb-6">
            Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['VS Code', 'Git'].map((tool) => (
              <motion.span
                key={tool}
                className="px-4 py-2 bg-neon-blue/10 text-neon-blue rounded-full border border-neon-blue/30"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 255, 255, 0.2)' }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;