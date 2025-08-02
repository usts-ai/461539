import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Messages', href: '#' },
    { name: 'Profil', href: '#' },
    { name: 'Paramètres', href: '#' },
  ];

  const headerVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        duration: 0.5
      }
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.header 
      className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
      initial="hidden"
      animate="visible"
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="font-bold text-xl">ConnectApp</span>
        </motion.div>
        
        {/* Menu pour mobile */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="focus:outline-none"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Menu pour desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="hover:text-blue-200 transition-colors duration-200"
            >
              {item.name}
            </a>
          ))}
          <motion.button
            className="bg-white text-blue-500 px-4 py-2 rounded-full font-medium hover:bg-blue-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Connexion
          </motion.button>
        </nav>
      </div>
      
      {/* Menu mobile déroulant */}
      <motion.div
        className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
        initial="closed"
        animate={isMenuOpen ? "open" : "closed"}
        variants={menuVariants}
      >
        <div className="px-4 pt-2 pb-4 bg-blue-600 rounded-b-lg shadow-lg">
          {menuItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="block py-2 text-white hover:bg-blue-700 px-3 rounded transition-colors"
            >
              {item.name}
            </a>
          ))}
          <motion.button
            className="w-full mt-3 bg-white text-blue-500 px-4 py-2 rounded-full font-medium hover:bg-blue-50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Connexion
          </motion.button>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
