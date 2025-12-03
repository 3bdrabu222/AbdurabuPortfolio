import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Heart, Code, Brain } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const interests = [
    { icon: Brain, text: t.about.interest1 },
    { icon: Code, text: t.about.interest2 },
    { icon: Code, text: t.about.interest3 },
    { icon: Heart, text: t.about.interest4 },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-white dark:bg-gray-900 transition-colors"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent" style={{ wordSpacing: '0.12em' }}>
            {t.about.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400" style={{ wordSpacing: '0.1em' }}>
            {t.about.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* About Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed" style={{ wordSpacing: '0.1em', lineHeight: '1.8' }}>
              {t.about.description}
            </p>

            {/* Education */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary-600 rounded-lg">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {t.about.education}
                </h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-semibold">
                {t.about.university}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {t.about.degree}
              </p>
              <p className="text-primary-600 dark:text-primary-400 font-medium mt-2">
                {t.about.year}
              </p>
              <p className="text-green-600 dark:text-green-400 font-bold mt-1">
                {t.about.gpa}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                {t.about.location}
              </p>
            </motion.div>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Heart className="text-primary-600" size={28} />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {t.about.interests}
              </h3>
            </div>

            <div className="grid gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="p-3 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg">
                    <interest.icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 font-medium">
                    {interest.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
