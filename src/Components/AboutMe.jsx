import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const AboutMe = () => {
  const { theme } = useTheme();

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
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

  const getNameGradient = () => {
    return theme === 'light' 
      ? 'bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent';
  };

  const getContentBackground = () => {
    return theme === 'light' 
      ? 'bg-white/80 backdrop-blur-sm border-gray-200/50'
      : 'bg-gray-900/40 backdrop-blur-sm border-gray-800/50';
  };

  const getContentTextColor = () => {
    return theme === 'light' ? 'text-gray-700' : 'text-gray-300';
  };

  const getGlowColors = () => {
    if (theme === 'light') {
      return {
        primary: 'rgba(59, 130, 246, 0.6)', // blue-500
        secondary: 'rgba(147, 51, 234, 0.4)', // purple-600
        tertiary: 'rgba(99, 102, 241, 0.15)', // indigo-500
      };
    }
    return {
      primary: 'rgba(6, 182, 212, 0.6)', // cyan-500
      secondary: 'rgba(34, 211, 238, 0.4)', // cyan-400
      tertiary: 'rgba(22, 78, 99, 0.08)', // cyan-900
    };
  };

  const getAnimatedBorderColors = () => {
    if (theme === 'light') {
      return [
        'rgba(59, 130, 246, 0)',
        'rgba(59, 130, 246, 0.6)',
        'rgba(147, 51, 234, 0.3)',
        'rgba(59, 130, 246, 0)'
      ];
    }
    return [
      'rgba(6, 182, 212, 0)',
      'rgba(6, 182, 212, 0.6)',
      'rgba(6, 182, 212, 0.3)',
      'rgba(6, 182, 212, 0)'
    ];
  };

  const getBoxShadowColors = () => {
    const colors = getGlowColors();
    return {
      primary: [
        `0 0 0px ${colors.primary.replace('0.6', '0')}`,
        `0 0 30px ${colors.primary}`,
        `0 0 60px ${colors.secondary}`,
        `0 0 0px ${colors.primary.replace('0.6', '0')}`
      ],
      secondary: [
        `0 0 0px ${colors.secondary.replace('0.4', '0')}`,
        `0 0 80px ${colors.secondary.replace('0.4', '0.15')}`,
        `0 0 0px ${colors.secondary.replace('0.4', '0')}`
      ]
    };
  };

  const getBackgroundColors = () => {
    const colors = getGlowColors();
    if (theme === 'light') {
      return [
        'rgba(219, 234, 254, 0)', // blue-100
        'rgba(219, 234, 254, 0.08)', // blue-100
        'rgba(219, 234, 254, 0)'
      ];
    }
    return [
      colors.tertiary.replace('0.08', '0'),
      colors.tertiary,
      colors.tertiary.replace('0.08', '0')
    ];
  };

  const getAccentColors = () => {
    return theme === 'light' 
      ? { primary: 'bg-blue-500', secondary: 'bg-purple-400', tertiary: 'bg-indigo-600' }
      : { primary: 'bg-cyan-400', secondary: 'bg-cyan-300', tertiary: 'bg-cyan-500' };
  };

  const getParticleColor = () => {
    return theme === 'light' ? 'bg-blue-400/40' : 'bg-cyan-400/40';
  };

  const getHoverGradient = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5'
      : 'bg-gradient-to-r from-cyan-500/0 to-cyan-400/0 group-hover:from-cyan-500/5 group-hover:to-cyan-400/5';
  };

  const glowColors = getGlowColors();
  const boxShadowColors = getBoxShadowColors();
  const backgroundColors = getBackgroundColors();
  const accentColors = getAccentColors();

  return (
    <section
      id="about"
      className={`py-16 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-32 right-20 w-80 h-80 ${
            theme === 'light' ? 'bg-blue-500/6' : 'bg-cyan-500/8'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, -60, 0],
            y: [0, 40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute bottom-32 left-20 w-96 h-96 ${
            theme === 'light' ? 'bg-purple-500/8' : 'bg-cyan-400/10'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute top-1/3 left-1/3 w-64 h-64 ${
            theme === 'light' ? 'bg-indigo-400/4' : 'bg-cyan-300/6'
          } rounded-full blur-3xl`}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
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
            className={`text-3xl sm:text-3xl text-center font-bold ${getTitleGradient()} mb-12`}
          >
            About Me
          </motion.h2>

          <motion.div
            variants={slideInFromLeft}
            className="relative group"
          >
            {/* Main content container */}
            <div className={`relative p-8 sm:p-12 rounded-2xl overflow-hidden ${getContentBackground()} border`}>
              {/* Enhanced glowing border effects */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                {/* Animated border glow */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border-2 ${
                    theme === 'light' ? 'border-blue-500/0' : 'border-cyan-500/0'
                  }`}
                  animate={{
                    borderColor: getAnimatedBorderColors(),
                    boxShadow: boxShadowColors.primary
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
                
                {/* Pulsing outer glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  animate={{
                    boxShadow: boxShadowColors.secondary
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: 1,
                    ease: 'easeInOut'
                  }}
                />
                
                {/* Subtle background pulse */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl ${
                    theme === 'light' ? 'bg-blue-100/0' : 'bg-cyan-900/0'
                  }`}
                  animate={{
                    backgroundColor: backgroundColors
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
                <motion.p
                  className={`text-lg sm:text-xl leading-relaxed ${getContentTextColor()}`}
                  variants={fadeIn}
                >
                  Hi, I'm{' '}
                  <motion.span
                    className={`font-bold ${getNameGradient()}`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Md. Rafiul Hasan
                  </motion.span>
                  . I began my programming journey driven by problem-solving, building on my engineering background where tackling challenges was part of my daily routine. I started with web fundamentals and the MERN stack, and now also build with Next.js, TypeScript, PostgreSQL and Prisma.
                </motion.p>
                
                <motion.p
                  className={`text-lg sm:text-xl leading-relaxed ${getContentTextColor()} mt-6`}
                  variants={fadeIn}
                >
                  I enjoy full-stack projects that solve real problems, such as role-based dashboards, rental and delivery platforms, and clean interfaces that feel easy to use.
                </motion.p>

                <motion.p
                  className={`text-lg sm:text-xl leading-relaxed ${getContentTextColor()} mt-6`}
                  variants={fadeIn}
                >
                  Outside of coding, I work as a freelance short-form video editor, shaping raw footage into short, engaging form. I'm observant, quick to spot patterns, and naturally inclined to find solutions, whether in a project or in everyday life.
                </motion.p>
              </div>

              {/* Decorative elements */}
              <div className={`absolute top-4 right-4 w-2 h-2 ${accentColors.primary} rounded-full opacity-60`} />
              <div className={`absolute bottom-4 left-4 w-1 h-1 ${accentColors.secondary} rounded-full opacity-40`} />
              <div className={`absolute top-1/2 right-6 w-1.5 h-1.5 ${accentColors.tertiary} rounded-full opacity-50`} />
            </div>

            {/* Hover effect overlay */}
            <motion.div
              className={`absolute inset-0 rounded-2xl ${getHoverGradient()} transition-all duration-500 pointer-events-none`}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </motion.div>
        </motion.div>

        {/* Floating accent particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 ${getParticleColor()} rounded-full`}
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${30 + Math.random() * 40}%`,
            }}
            animate={{
              y: [-10, -30, -10],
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

export default AboutMe;