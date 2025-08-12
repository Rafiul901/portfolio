import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { ArrowLeft, ExternalLink, Github, Code, Database, Server, Shield, Lightbulb, Target } from "lucide-react";

const ProjectDetails = ({ project, onBack }) => {
  const { theme } = useTheme();

  // Project data with detailed information
  const projectData = {
    "RePlate": {
      name: "RePlate",
      description: "A comprehensive food donation platform that bridges the gap between restaurants with excess food and charitable organizations in need. The platform features real-time inventory management, automated matching algorithms, and secure donation tracking to maximize food redistribution efficiency.",
      image: project?.image,
      liveLink: "https://replate11.netlify.app/",
      githubClient: "https://github.com/Rafiul901/RePlate",
      techStack: ["Tailwind CSS","JavaScript","MongoDB", "Express.js", "React.js", "Node.js", "Firebase Authentication","Stripe API"],
      challenges: [
        {
          icon: <Shield className="w-5 h-5" />,
          title: "Authentication & Authorization",
          description: "Implemented secure JWT-based authentication with role-based access control for restaurants, charities, and administrators. Handled token refresh mechanisms and secure route protection."
        },
        {
          icon: <Database className="w-5 h-5" />,
          title: "Database Design",
          description: "Designed complex MongoDB schemas with proper relationships between users, donations, and organizations. Optimized queries for real-time inventory updates and donation matching."
        },
        {
          icon: <Code className="w-5 h-5" />,
          title: "API Integration",
          description: "Integrated multiple third-party APIs including payment processing, image storage, and location services. Handled API rate limits and error scenarios gracefully."
        }
      ],
      improvements: [
        "Implement machine learning for better donation-charity matching based on historical data",
        "Add mobile application with push notifications for instant updates",
        "Integrate with food safety regulations and expiration date tracking",
        "Develop analytics dashboard for impact measurement and reporting",
        "Add multi-language support for broader accessibility"
      ]
    },
    "FactFlow": {
      name: "FactFlow",
      description: "FactFlow is an article-based platform where users can read a wide range of articles on various topics and also contribute by posting their own content. It encourages community engagement through content sharing and discussion, providing a seamless and interactive reading experience.",
      image: project?.image,
      liveLink: "https://fact-flow001.netlify.app/",
      githubClient: "https://github.com/Rafiul901/FactFlow",
      techStack: ["Tailwind CSS","JavaScript","MongoDB", "Express.js", "React.js", "Node.js", "Firebase Authentication"],
      challenges: [
        {
          icon: <Shield className="w-5 h-5" />,
          title: "User Authentication",
          description: "Developed a secure authentication system with email and google. Implemented user roles for authors and readers to manage content access."
        },
        {
          icon: <Database className="w-5 h-5" />,
          title: "Dynamic Content Management",
          description: "Handled real-time content updates and synchronization to ensure smooth user experience while posting and reading articles."
        },
        {
          icon: <Code className="w-5 h-5" />,
          title: "Responsive UI Design",
          description: "Designed a responsive and readable interface across multiple devices to enhance usability and accessibility."
        }
      ],
      improvements: [
        "Add advanced content moderation tools to maintain quality and reliability.",
        "Implement personalized article recommendations using machine learning.",
        "Expand platform support to include multimedia content such as videos and podcasts."
      ]
    },
    "FlexTask": {
      name: "FlexTask",
      description: "FlexTask is a platform that connects individuals needing small tasks done with freelancers looking for work opportunities. Users can post tasks, browse and bid on available jobs, and communicate to agree on terms based on skills, budget, and deadlines, making freelance collaboration simple and efficient.",
      image: project?.image,
      liveLink: "https://flex-task001.netlify.app/",
      githubClient: "https://github.com/Rafiul901/flex-task",
      techStack: ["Tailwind CSS","JavaScript","MongoDB", "Express.js", "React.js", "Node.js", "Firebase Authentication"],
      challenges: [
        {
          icon: <Shield className="w-5 h-5" />,
          title: "Authentication System",
          description: "Implemented secure user authentication with Firebase, handling email/password login, social sign-ins."
        },
        {
          icon: <Database className="w-5 h-5" />,
          title: "Database Optimization",
          description: "Designed scalable database schema for projects, tasks, and user relationships. Implemented efficient querying for real-time updates and team synchronization."
        }
      ],
      improvements: [
        "Implement time tracking and productivity analytics",
        "Create mobile app for on-the-go task management",
        "Implement advanced filters and recommendations for better task and freelancer discovery.",
        "Introduce review and rating system to build trust and ensure quality work."
      ]
    }
  };

  const currentProject = projectData[project?.name] || projectData["RePlate"];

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
          <motion.button
            onClick={onBack}
            className={`flex items-center gap-2 mb-8 px-4 py-2 rounded-lg ${
              theme === 'light' 
                ? 'text-blue-600 hover:bg-blue-50 border border-blue-200' 
                : 'text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/30'
            } transition-all`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </motion.button>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Project Header */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-8 border`}>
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
                    <a
                      href={currentProject.githubClient}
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
                  </div>
                </div>
                {currentProject.image && (
                  <div className="relative">
                    <img 
                      src={currentProject.image} 
                      alt={currentProject.name} 
                      className="w-full h-64 object-cover rounded-xl shadow-lg"
                    />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Technology Stack */}
            <motion.div variants={itemVariants} className={`${getCardBackground()} rounded-2xl p-6 border`}>
              <h2 className={`text-2xl font-bold mb-4 ${getAccentColor()}`}>
                Technology Stack (MERN)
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
                {currentProject.challenges.map((challenge, index) => (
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
                        {challenge.icon}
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
                ))}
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