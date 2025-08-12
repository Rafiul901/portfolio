import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const { theme } = useTheme();

  const educationData = [
    {
  degree: "Bachelor of Science in Materials Science and Engineering",
  institution: "Khulna University of Engineering and Technology (KUET)",
  location: "Khulna, Bangladesh",
  duration: "2019 - 2024",
  description: "Developed strong problem-solving, analytical, and research skills through engineering projects. Explored programming and computational tools for simulations, data analysis, and automation. Applied logical thinking and teamwork in multidisciplinary projects.",
  achievements: [
    "Explored computational materials modeling using CASTEP to understand atomic-level properties and electronic structures.",
    "Worked with large datasets for research and analysis",
   
    "Presented technical findings using clear and structured communication"
  ]
}

  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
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
      ? 'bg-white/80 backdrop-blur-sm border-gray-200/50'
      : 'bg-gray-900/40 backdrop-blur-sm border-gray-800/50';
  };

  const getContentTextColor = () => {
    return theme === 'light' ? 'text-gray-700' : 'text-gray-300';
  };

  const getAccentTextColor = () => {
    return theme === 'light' ? 'text-blue-600' : 'text-cyan-400';
  };

  const getSecondaryTextColor = () => {
    return theme === 'light' ? 'text-gray-600' : 'text-gray-400';
  };

  const getIconColor = () => {
    return theme === 'light' ? 'text-blue-500' : 'text-cyan-400';
  };

  const getAnimatedBorderColors = () => {
    if (theme === 'light') {
      return [
        'rgba(59, 130, 246, 0)',
        'rgba(59, 130, 246, 0.4)',
        'rgba(147, 51, 234, 0.2)',
        'rgba(59, 130, 246, 0)'
      ];
    }
    return [
      'rgba(6, 182, 212, 0)',
      'rgba(6, 182, 212, 0.4)',
      'rgba(6, 182, 212, 0.2)',
      'rgba(6, 182, 212, 0)'
    ];
  };

  const getBoxShadowColors = () => {
    if (theme === 'light') {
      return [
        '0 0 0px rgba(59, 130, 246, 0)',
        '0 0 25px rgba(59, 130, 246, 0.3)',
        '0 0 50px rgba(147, 51, 234, 0.2)',
        '0 0 0px rgba(59, 130, 246, 0)'
      ];
    }
    return [
      '0 0 0px rgba(6, 182, 212, 0)',
      '0 0 25px rgba(6, 182, 212, 0.4)',
      '0 0 50px rgba(34, 211, 238, 0.2)',
      '0 0 0px rgba(6, 182, 212, 0)'
    ];
  };

  const getHoverGradient = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5'
      : 'bg-gradient-to-r from-cyan-500/0 to-cyan-400/0 group-hover:from-cyan-500/5 group-hover:to-cyan-400/5';
  };

  return (
    <section
      id="education"
      className={`py-16 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-20 left-16 w-72 h-72 ${
            theme === 'light' ? 'bg-blue-500/6' : 'bg-cyan-500/8'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, 70, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute bottom-20 right-16 w-80 h-80 ${
            theme === 'light' ? 'bg-purple-500/8' : 'bg-cyan-400/10'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${
            theme === 'light' ? 'rgb(59, 130, 246)' : 'rgb(6, 182, 212)'
          } 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="space-y-8"
        >
          <motion.h2
            variants={fadeIn}
            className={`text-3xl sm:text-4xl text-center font-bold ${getTitleGradient()} mb-12`}
          >
            Educational Qualification
          </motion.h2>

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={slideInFromRight}
              className="relative group"
            >
              {/* Main education card */}
              <div className={`relative p-8 sm:p-10 rounded-2xl overflow-hidden ${getCardBackground()} border`}>
                {/* Enhanced glowing border effects */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <motion.div
                    className={`absolute inset-0 rounded-2xl border-2 ${
                      theme === 'light' ? 'border-blue-500/0' : 'border-cyan-500/0'
                    }`}
                    animate={{
                      borderColor: getAnimatedBorderColors(),
                      boxShadow: getBoxShadowColors()
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Header with icon and degree */}
                  <motion.div 
                    className="flex items-start gap-4 mb-6"
                    variants={fadeIn}
                  >
                    <motion.div
                      className={`p-3 rounded-xl ${
                        theme === 'light' ? 'bg-blue-100' : 'bg-cyan-900/30'
                      }`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <GraduationCap className={`w-8 h-8 ${getIconColor()}`} />
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3
                        className={`text-2xl sm:text-2xl font-bold ${getAccentTextColor()} mb-2`}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {edu.degree}
                      </motion.h3>
                      <motion.h4
                        className={`text-xl sm:text-2xl font-semibold ${getTextClass()} mb-1`}
                        variants={fadeIn}
                      >
                        {edu.institution}
                      </motion.h4>
                    </div>
                  </motion.div>

                  {/* Details section */}
                  <motion.div 
                    className="flex flex-wrap gap-6 mb-6"
                    variants={fadeIn}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-5 h-5 ${getIconColor()}`} />
                      <span className={`${getSecondaryTextColor()} font-medium`}>
                        {edu.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className={`w-5 h-5 ${getIconColor()}`} />
                      <span className={`${getSecondaryTextColor()} font-medium`}>
                        {edu.duration}
                      </span>
                    </div>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    className={`text-lg leading-relaxed ${getContentTextColor()} mb-6`}
                    variants={fadeIn}
                  >
                    {edu.description}
                  </motion.p>

                  {/* Achievements */}
                  <motion.div variants={fadeIn}>
                    <div className="flex items-center gap-2 mb-4">
                      <Award className={`w-6 h-6 ${getIconColor()}`} />
                      <h5 className={`text-lg font-semibold ${getTextClass()}`}>
                        Key Highlights
                      </h5>
                    </div>
                    <motion.ul className="space-y-3">
                      {edu.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          custom={i}
                          variants={listItemVariants}
                          className={`flex items-start gap-3 ${getContentTextColor()}`}
                        >
                          <motion.div
                            className={`w-2 h-2 rounded-full ${
                              theme === 'light' ? 'bg-blue-500' : 'bg-cyan-400'
                            } mt-2 flex-shrink-0`}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1 + 0.5 }}
                          />
                          <span className="text-base leading-relaxed">
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>
                </div>

                {/* Decorative elements */}
                <div className={`absolute top-4 right-4 w-2 h-2 ${
                  theme === 'light' ? 'bg-blue-500' : 'bg-cyan-400'
                } rounded-full opacity-60`} />
                <div className={`absolute bottom-4 left-4 w-1 h-1 ${
                  theme === 'light' ? 'bg-purple-400' : 'bg-cyan-300'
                } rounded-full opacity-40`} />
              </div>

              {/* Hover effect overlay */}
              <motion.div
                className={`absolute inset-0 rounded-2xl ${getHoverGradient()} transition-all duration-500 pointer-events-none`}
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 200 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Floating accent particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 ${
              theme === 'light' ? 'bg-blue-400/40' : 'bg-cyan-400/40'
            } rounded-full`}
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${25 + Math.random() * 50}%`,
            }}
            animate={{
              y: [-8, -25, -8],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Education;