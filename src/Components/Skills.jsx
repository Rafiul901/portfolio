import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import "devicon/devicon.min.css";

const Skills = () => {
  const { theme } = useTheme();

  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", iconClass: "devicon-html5-plain colored" },
        { name: "CSS3", iconClass: "devicon-css3-plain colored" },
        { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
        { name: "TypeScript", iconClass: "devicon-typescript-plain colored" },
        { name: "React", iconClass: "devicon-react-original colored" },
        { name: "Next.js", iconClass: "devicon-nextjs-plain" },
        { name: "Tailwind CSS", iconClass: "devicon-tailwindcss-original colored" },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", iconClass: "devicon-nodejs-plain colored" },
        { name: "Express.js", iconClass: "devicon-express-original" },
        { name: "PostgreSQL", iconClass: "devicon-postgresql-plain colored" },
        { name: "Prisma", iconClass: "devicon-prisma-original" },
        { name: "MongoDB", iconClass: "devicon-mongodb-plain colored" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "GitHub", iconClass: "devicon-github-original" },
        { name: "Firebase Auth", iconClass: "devicon-firebase-plain colored" },
        { name: "Axios", iconClass: "devicon-axios-plain colored" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8 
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

  const getGlowColor = () => {
    return theme === 'light' ? 'blue' : 'cyan';
  };

  const getParticleColor = () => {
    return theme === 'light' ? 'bg-blue-400/60' : 'bg-cyan-400/60';
  };

  const getSecondaryTextColor = () => {
    return theme === 'light' ? 'text-gray-600 group-hover:text-gray-900' : 'text-gray-300 group-hover:text-white';
  };

  const getAxiosGradient = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent border-blue-500/30'
      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 bg-clip-text text-transparent border-cyan-500/30';
  };

  const getAnimatedBorderColor = () => {
    return theme === 'light' 
      ? ["rgba(59, 130, 246, 0)", "rgba(59, 130, 246, 0.3)", "rgba(59, 130, 246, 0)"]
      : ["rgba(6, 182, 212, 0)", "rgba(6, 182, 212, 0.3)", "rgba(6, 182, 212, 0)"];
  };

  return (
    <section id="skills" className={`py-16 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}>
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
        <motion.div
          className={`absolute top-1/2 left-1/2 w-72 h-72 ${
            theme === 'light' ? 'bg-indigo-400/6' : 'bg-cyan-300/8'
          } rounded-full blur-3xl`}
          animate={{
            x: [-150, 150, -150],
            y: [-100, 100, -100],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${
            theme === 'light' ? 'rgb(59, 130, 246)' : 'rgb(6, 182, 212)'
          } 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10">
        <motion.h2
          className={`text-4xl sm:text-3xl font-bold text-center mb-16 ${getTitleGradient()}`}
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          My Skills
        </motion.h2>

        {skillGroups.map((group) => (
        <div key={group.title} className="mb-12">
        <h3 className={`text-xl font-semibold text-center mb-6 ${theme === 'light' ? 'text-gray-800' : 'text-gray-200'}`}>
          {group.title}
        </h3>
        <motion.div
          className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {group.skills.map(({ name, iconClass }) => (
            <motion.div
              key={name}
              className="group relative"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.1,
                rotateY: 10,
                transition: { type: "spring", stiffness: 300 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`flex flex-col items-center w-28 sm:w-36 p-4 sm:p-6 rounded-2xl ${getCardBackground()} transition-all duration-300 hover:shadow-lg`}>
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 rounded-2xl ${
                  theme === 'light' 
                    ? 'bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10'
                    : 'bg-gradient-to-r from-cyan-500/0 to-cyan-400/0 group-hover:from-cyan-500/10 group-hover:to-cyan-400/10'
                } transition-all duration-300`} />
                
                <div className="relative z-10 flex flex-col items-center">
                  {iconClass ? (
                    <motion.i
                      className={`${iconClass} text-5xl sm:text-6xl mb-4`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    />
                  ) : (
                    <motion.div
                      className={`text-center text-lg font-semibold ${getAxiosGradient()} rounded-lg px-4 py-3 mb-4 border`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {name}
                    </motion.div>
                  )}
                  <p className={`text-sm sm:text-base font-medium ${getSecondaryTextColor()} transition-colors duration-300 text-center`}>
                    {name}
                  </p>
                </div>

                {/* Animated border */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border-2 ${
                    theme === 'light' ? 'border-blue-500/0' : 'border-cyan-500/0'
                  }`}
                  initial={false}
                  animate={{ 
                    borderColor: getAnimatedBorderColor()
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
        </div>
        ))}


        {/* Floating particles effect */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 ${getParticleColor()} rounded-full`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Skills;