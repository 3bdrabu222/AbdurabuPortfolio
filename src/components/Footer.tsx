import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/3bdrabu222', label: 'GitHub', external: true },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abdurabu-saleh-ba7a7531a', label: 'LinkedIn', external: true },
    { icon: Mail, href: '#contact', label: 'Email', external: false },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="p-3 bg-gray-800 rounded-full hover:bg-primary-600 transition-colors"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
              <span>{t.footer.designed}</span>
              <Heart size={16} className="text-red-500 animate-pulse" />
              <span>{t.footer.by}</span>
              <span className="text-primary-400 font-semibold">Abdurabu Saleh</span>
            </p>
            <p className="text-gray-500 text-sm">
              © {currentYear} Abdurabu Saleh Abdurabu Ali. {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
