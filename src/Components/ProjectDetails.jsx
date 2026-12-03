import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { ArrowLeft, ExternalLink, Github, Code, Database, Shield, Lightbulb, Target } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/projects";

const challengeIcons = [Shield, Database, Code];

const ProjectDetails = () => {
  const { theme } = useTheme();
  const { slug } = useParams();
  const currentProject = projects.find((project) => project.slug === slug);

  if (!currentProject) return <Navigate to="/" replace />;

  // Theme-based styles
  const getBackgroundClass = () => {
    return theme === 'light' ? 'bg-gray-50' : 'bg-black';
  };

  const getTextClass = () => {
    return theme === 'light' ? 'text-gray-900' : 'text-white';
  };

  const getCardBackground = () => {
    return theme === 'light' 
      ? 'bg-white/80 backdrop-blur-sm border-gray-200/50'
      : 'bg-gray-900/50 backdrop-blur-sm border-gray-800/50';
  };

  const getAccentColor = () => {
    return theme === 'light' ? 'text-blue-600' : 'text-cyan-400';
  };

  const getButtonClass = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-gray-900 hover:from-cyan-400 hover:to-cyan-300';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-20 left-10 w-96 h-96 ${
            theme === 'light' ? 'bg-blue-500/5' : 'bg-cyan-500/8'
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
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/#projects"
            className={`inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg ${
              theme === 'light'
                ? 'text-blue-600 hover:bg-blue-50 border border-blue-200'
                : 'text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/30'
            } transition-all`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Project Header */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-5 sm:p-8 border`}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h1 className={`text-4xl font-bold mb-4 ${getAccentColor()}`}>
                    {currentProject.name}
                  </h1>
                  <p className={`text-lg mb-6 ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
                    {currentProject.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={currentProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${getButtonClass()} transition-all`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    {currentProject.github ? (
                    <a
                      href={currentProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
                        theme === 'light'
                          ? 'text-blue-600 border border-blue-500/30 hover:bg-blue-500/10'
                          : 'text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10'
                      } transition-all`}
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repository
                    </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-400/40 opacity-70">
                        <Github className="w-4 h-4" />
                        GitHub link coming soon
                      </span>
                    )}
                  </div>
                </div>
                {currentProject.image && (
                  <div className="relative">
                    <img 
                      src={currentProject.image} 
                      alt={currentProject.name} 
                      className="w-full h-64 object-cover object-top rounded-xl shadow-lg"
                    />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Technology Stack */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-6 border`}>
              <h2 className={`text-2xl font-bold mb-4 ${getAccentColor()}`}>
                Technology Stack
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {currentProject.techStack.map((tech, index) => (
                  <div
                    key={index}
                    className={`px-3 py-2 rounded-lg text-center font-medium ${
                      theme === 'light'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                    }`}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Challenges Faced */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-6 border`}>
              <h2 className={`text-2xl font-bold mb-6 ${getAccentColor()}`}>
                Challenges Faced
              </h2>
              <div className="space-y-4">
                {currentProject.challenges.map((challenge, index) => {
                  const Icon = challengeIcons[index % challengeIcons.length];
                  return (
                  <div
                    key={index}
                    className={`p-4 rounded-xl ${
                      theme === 'light' 
                        ? 'bg-gray-50 border border-gray-200' 
                        : 'bg-gray-800/50 border border-gray-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${getAccentColor()} bg-opacity-10`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className={`font-semibold mb-2 ${getAccentColor()}`}>
                          {challenge.title}
                        </h3>
                        <p className={theme === 'light' ? 'text-gray-600' : 'text-gray-300'}>
                          {challenge.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Future Improvements */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-6 border`}>
              <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${getAccentColor()}`}>
                <Target className="w-6 h-6" />
                Future Improvements & Plans
              </h2>
              <div className="space-y-3">
                {currentProject.improvements.map((improvement, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 p-3 rounded-lg ${
                      theme === 'light' 
                        ? 'hover:bg-gray-50 border border-transparent hover:border-blue-200' 
                        : 'hover:bg-gray-800/30 border border-transparent hover:border-cyan-500/30'
                    } transition-all`}
                  >
                    <Lightbulb className={`w-5 h-5 mt-0.5 ${getAccentColor()} flex-shrink-0`} />
                    <p className={theme === 'light' ? 'text-gray-700' : 'text-gray-300'}>
                      {improvement}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;