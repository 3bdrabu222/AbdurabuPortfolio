import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Clock, Phone, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.info.email,
      value: t.contact.info.emailValue,
      href: `mailto:${t.contact.info.emailValue}`,
    },
    {
      icon: Phone,
      label: t.contact.info.phone,
      value: t.contact.info.phoneValue,
      href: `tel:${t.contact.info.phoneValue}`,
    },
    {
      icon: MapPin,
      label: t.contact.info.location,
      value: t.contact.info.locationValue,
      href: null,
    },
    {
      icon: Clock,
      label: t.contact.info.availability,
      value: t.contact.info.availabilityStatus,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 bg-gradient-to-br from-primary-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent" style={{ wordSpacing: '0.12em' }}>
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4" style={{ wordSpacing: '0.1em' }}>
            {t.contact.subtitle}
          </p>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" style={{ wordSpacing: '0.1em', lineHeight: '1.8' }}>
            {t.contact.description}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="p-3 bg-gradient-to-br from-primary-600 to-purple-600 rounded-lg flex-shrink-0">
                  <info.icon className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                    {info.label}
                  </h4>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors break-all"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Links & Email Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center space-y-8"
          >
            {/* Email Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${t.contact.info.emailValue}`}
              className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              <Mail size={28} />
              <span>{t.contact.sendEmail}</span>
            </motion.a>

            {/* Social Media Links */}
            <div className="flex items-center justify-center gap-6">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com/3bdrabu222"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-gray-900 dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-all group"
                aria-label="GitHub"
              >
                <Github size={32} className="text-white group-hover:scale-110 transition-transform" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.linkedin.com/in/abdurabu-saleh-ba7a7531a"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-blue-600 dark:bg-blue-700 rounded-xl shadow-lg hover:shadow-2xl transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin size={32} className="text-white group-hover:scale-110 transition-transform" />
              </motion.a>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {t.contact.socialText}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
