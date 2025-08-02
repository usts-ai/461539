import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  // Navigation items
  const navItems = [
    { icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ), label: 'Accueil', active: true },
    { icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ), label: 'Messages', active: false },
    { icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ), label: 'Notifs', active: false },
    { icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ), label: 'Profil', active: false }
  ];

  // Animation variants
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15
      }
    }
  };

  const itemVariants = {
    hover: { 
      scale: 1.1, 
      y: -5,
      transition: { 
        type: "spring" as const,
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.9 }
  };

  return (
    <motion.footer 
      className="bg-white border-t border-gray-200 fixed bottom-0 left-0 right-0 z-10 py-2"
      initial="hidden"
      animate="visible"
      variants={footerVariants}
    >
      <div className="max-w-md mx-auto">
        <nav className="flex justify-around items-center">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              className={`flex flex-col items-center pt-1 pb-1 ${
                item.active 
                  ? 'text-blue-500' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              whileHover="hover"
              whileTap="tap"
              variants={itemVariants}
            >
              <div className="relative">
                {item.icon}
                {item.label === 'Notifs' && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    3
                  </span>
                )}
              </div>
              <span className="text-xs mt-1">{item.label}</span>
              
              {/* Indicateur d'onglet actif */}
              {item.active && (
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 mx-auto w-1/2 h-1 bg-blue-500 rounded-t-full"
                  layoutId="activeTab"
                />
              )}
            </motion.button>
          ))}
        </nav>
      </div>

      {/* Copyright et liens rapides (visible uniquement sur les grands écrans) */}
      <div className="hidden md:block border-t border-gray-200 mt-2 pt-4 pb-2 text-center">
        <div className="text-sm text-gray-500">
          <p>&copy; 2025 ConnectApp. Tous droits réservés.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="text-blue-600 hover:underline">Conditions d'utilisation</a>
            <a href="#" className="text-blue-600 hover:underline">Politique de confidentialité</a>
            <a href="#" className="text-blue-600 hover:underline">Aide</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
