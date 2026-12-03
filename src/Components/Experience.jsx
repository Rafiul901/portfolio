import { motion } from 'framer-motion';
import { Clapperboard } from 'lucide-react';
import { useTheme } from '../ThemeContext';

const experience = [
  {
    role: 'Short-Form Video Editor',
    type: 'Freelance',
    points: [
      'Edit short-form videos for freelance work',
      'Shape raw footage into concise, engaging form',
    ],
  },
];

const Experience = () => {
  const { theme } = useTheme();
  const light = theme === 'light';
  const accent = light ? 'text-blue-600' : 'text-cyan-400';
  const muted = light ? 'text-gray-700' : 'text-gray-300';

  return (
    <section id="experience" className={`py-16 px-4 sm:px-6 lg:px-8 ${light ? 'bg-gray-50 text-gray-900' : 'bg-black text-white'}`}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`text-3xl sm:text-4xl text-center font-bold mb-12 bg-gradient-to-r bg-clip-text text-transparent ${light ? 'from-blue-600 to-purple-600' : 'from-cyan-400 to-cyan-200'}`}>
          Experience
        </h2>
        {experience.map((job) => (
          <motion.div key={job.role}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className={`p-8 rounded-2xl border ${light ? 'bg-white border-gray-200' : 'bg-gray-900/40 border-gray-800'}`}>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${light ? 'bg-blue-100' : 'bg-cyan-900/30'}`}>
                <Clapperboard className={`w-8 h-8 ${accent}`} />
              </div>
              <div>
                <h3 className={`text-2xl font-bold ${accent}`}>{job.role}</h3>
                <p className="font-semibold">{job.type}</p>
              </div>
            </div>
            <ul className={`mt-6 space-y-2 list-disc pl-5 ${muted}`}>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
