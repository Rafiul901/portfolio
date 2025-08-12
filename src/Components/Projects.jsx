import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import replateImg from '../assets/2.png';
import factflowImg from '../assets/1.png';
import flextaskImg from '../assets/3.png';
import ProjectDetails from './ProjectDetails';

const Projects = () => {
  const { theme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setShowDetails(true);
  };

  const handleBackToProjects = () => {
    setShowDetails(false);
    setSelectedProject(null);
  };

  // If showing details, render the ProjectDetails component
  if (showDetails && selectedProject) {
    return (
      <ProjectDetails 
        project={selectedProject} 
        onBack={handleBackToProjects} 
      />
    );
  }

  const projects = [
      {
    name: "RePlate",
    description: "Food donation platform connecting restaurants with charities to reduce food waste.",
    link: "https://replate11.netlify.app/",
    image: replateImg,
  },
  {
    name: "FactFlow",
    description: "Real-time fact-checking platform that verifies news articles using AI verification.",
    link: "https://fact-flow001.netlify.app/",
    image: factflowImg,
  },
  {
    name: "FlexTask",
    description: "Collaborative task management app with drag-and-drop functionality and team features.",
    link: "https://flex-task001.netlify.app/",
    image: flextaskImg,
  },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: -30 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  // Theme-based styles
  const getBackgroundClass = () => {
    return theme === 'light' ? 'bg-gray-50' : 'bg-black';
  };

  const getTextClass = () => {
    return theme === 'light' ? 'text-gray-900' : 'text-white';
  };

  const getTitleGradient = () => {
    return theme === 'light' 
      ? 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent';
  };

  const getCardBackground = () => {
    return theme === 'light' 
      ? 'bg-white/80 backdrop-blur-sm border-gray-200/50 hover:border-blue-500/50 hover:shadow-blue-500/20'
      : 'bg-gray-900/50 backdrop-blur-sm border-gray-800/50 hover:border-cyan-500/50 hover:shadow-cyan-500/20';
  };

  const getButtonClass = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-gray-900 hover:from-cyan-400 hover:to-cyan-300';
  };

  return (
    <section id="projects" className={`py-16 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-20 left-10 w-96 h-96 ${
            theme === 'light' ? 'bg-blue-500/8' : 'bg-cyan-500/10'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute bottom-20 right-10 w-80 h-80 ${
            theme === 'light' ? 'bg-purple-500/10' : 'bg-cyan-400/15'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="relative z-10">
        <motion.h2
          className={`text-3xl sm:text-3xl font-bold text-center mb-16 ${getTitleGradient()}`}
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          My Projects
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project) => (
            <motion.div
              key={project.name}
              className="group relative"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <div className={`h-full flex flex-col rounded-2xl overflow-hidden ${getCardBackground()} transition-all duration-300 hover:shadow-lg`}>
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 ${
                    theme === 'light' 
                      ? 'bg-gradient-to-t from-white/80 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-black/80 via-transparent to-transparent'
                  }`} />
                </div>

                {/* Project Content */}
                <div className="flex-1 p-6 flex flex-col">
                  <h3 className={`text-xl font-bold mb-2 ${
                    theme === 'light' ? 'text-blue-600' : 'text-cyan-400'
                  }`}>
                    {project.name}
                  </h3>
                  <p className={`mb-4 ${
                    theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                  }`}>
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4 flex flex-col sm:flex-row gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-lg font-medium text-center transition-all ${getButtonClass()}`}
                    >
                      Live Demo
                    </a>
                    <button
                      onClick={() => handleViewDetails(project)}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        theme === 'light'
                          ? 'text-blue-600 border border-blue-500/30 hover:bg-blue-500/10'
                          : 'text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10'
                      } transition-all`}
                    >
                      View Details
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;