import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { Mail, Phone, MessageCircle } from "lucide-react";

const Contact = () => {
  const { theme } = useTheme();

  const contactInfo = [
    {
      type: "Email",
      value: "rafiuldipu2480@gmail.com",
      href: "mailto:rafiuldipu2480@gmail.com",
      icon: <Mail className="w-6 h-6" />
    },
    {
      type: "Phone",
      value: "01679384620",
      href: "tel:+8801679384620",
      icon: <Phone className="w-6 h-6" />
    },
    {
      type: "WhatsApp",
      value: "+8801679384620",
      href: "https://wa.me/8801679384620",
      icon: <MessageCircle className="w-6 h-6" />
    }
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

  const getIconColor = () => {
    return theme === 'light' ? 'text-blue-600' : 'text-cyan-400';
  };

  const getButtonClass = () => {
    return theme === 'light'
      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-gray-900 hover:from-cyan-400 hover:to-cyan-300';
  };

  const getAnimatedBorderColor = () => {
    return theme === 'light' 
      ? ["rgba(59, 130, 246, 0)", "rgba(59, 130, 246, 0.3)", "rgba(59, 130, 246, 0)"]
      : ["rgba(6, 182, 212, 0)", "rgba(6, 182, 212, 0.3)", "rgba(6, 182, 212, 0)"];
  };

  return (
    <section id="contact" className={`py-16 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} ${getTextClass()} relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className={`absolute top-20 right-10 w-96 h-96 ${
            theme === 'light' ? 'bg-blue-500/8' : 'bg-cyan-500/10'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute bottom-20 left-10 w-80 h-80 ${
            theme === 'light' ? 'bg-purple-500/10' : 'bg-cyan-400/15'
          } rounded-full blur-3xl`}
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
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
          Get In Touch
        </motion.h2>

        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <motion.div
                key={contact.type}
                className="group relative"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.03,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <div className={`h-full flex flex-col items-center text-center p-6 rounded-2xl ${getCardBackground()} transition-all duration-300 hover:shadow-lg relative`}>
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-full ${
                    theme === 'light' ? 'bg-blue-500/10' : 'bg-cyan-500/10'
                  } flex items-center justify-center mb-4`}>
                    <div className={getIconColor()}>
                      {contact.icon}
                    </div>
                  </div>

                  {/* Contact Type */}
                  <h3 className={`text-lg font-semibold mb-2 ${
                    theme === 'light' ? 'text-blue-600' : 'text-cyan-400'
                  }`}>
                    {contact.type}
                  </h3>

                  {/* Contact Value */}
                  <a
                    href={contact.href}
                    target={contact.type === "WhatsApp" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`relative z-10 mb-4 break-all underline-offset-4 hover:underline after:absolute after:-inset-2 ${
                      theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                    }`}
                  >
                    {contact.value}
                  </a>

                  {/* Animated border */}
                  <motion.div
                    className={`pointer-events-none absolute inset-0 rounded-2xl border-2 ${
                      theme === 'light' ? 'border-blue-500/0' : 'border-cyan-500/0'
                    }`}
                    initial={false}
                    animate={{ 
                      borderColor: getAnimatedBorderColor()
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Contact Message */}
          <motion.div
            className={`text-center p-8 rounded-2xl ${getCardBackground()}`}
            variants={itemVariants}
          >
            <h3 className={`text-2xl font-bold mb-4 ${
              theme === 'light' ? 'text-blue-600' : 'text-cyan-400'
            }`}>
              Let's Work Together
            </h3>
            <p className={`text-lg ${
              theme === 'light' ? 'text-gray-600' : 'text-gray-300'
            }`}>
              I'm open to discussing new opportunities, creative projects, or potential collaborations. 
              Feel free to reach out through any of the methods above!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;