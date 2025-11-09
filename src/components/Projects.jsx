import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const projects = [
    {
      id: 1,
      title: "Smart Irrigation Drone (SIH Finalist)",
      description:
        "AI-enabled autonomous drone that maps crops, detects health status, and automates irrigation through cloud control.",
      image: "/projects/project1.jpg",
      tags: [],
      demoLink: "#",
      githubLink: "https://github.com/Abhinaw24",
      featured: true,
    },
    {
      id: 2,
      title: "Smart Agriculture ",
      description:
        "A Wi-Fi based smart irrigation system with master-slave ESP32 nodes for synchronized watering and field monitoring.Includes remote relay control for pumps and a touch-based OLED interface for on-site manual control.",
      image: "/projects/project2.jpg",
      tags: [],
      demoLink: "#",
      githubLink: "https://github.com/Abhinaw24",
      featured: false,
    },
  ];

  return (
    <section id="projects" ref={ref} className="py-20 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-4 text-gradient"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-space-gray/50 rounded-2xl overflow-hidden glow-effect hover:glow-effect-hover transition-all duration-500"
              whileHover={{ y: -10 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 font-orbitron">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-neon-blue/10 text-neon-blue rounded-full text-xs border border-neon-blue/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.demoLink}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-neon-blue to-purple-glow text-space-black font-semibold rounded-lg hover:scale-105 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    className="flex items-center gap-2 px-4 py-2 border border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue/10 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Github size={16} />
                    GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.a
            href="https://github.com/abhinawojha"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-neon-blue text-neon-blue rounded-full font-semibold hover:bg-neon-blue/10 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
          >
            View All Projects
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
