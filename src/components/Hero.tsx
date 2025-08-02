import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  // Variants d'animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 80,
        duration: 0.6
      }
    }
  };

  return (
    <motion.section 
      className="pt-6 pb-12 px-4 md:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="max-w-md mx-auto text-center">
        <motion.div 
          className="mb-6 relative"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
          <img 
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
            alt="Communication mobile sécurisée" 
            className="w-32 h-32 object-cover rounded-full mx-auto shadow-lg border-4 border-white"
          />
        </motion.div>
        
        <motion.h1 
          className="text-3xl md:text-4xl font-bold mb-4 text-gradient"
          variants={itemVariants}
        >
          ConnectApp
        </motion.h1>
        
        <motion.p 
          className="text-gray-600 mb-8 text-lg"
          variants={itemVariants}
        >
          Communication en temps réel, sécurisée et confidentielle pour tous vos échanges importants.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row justify-center gap-4"
          variants={itemVariants}
        >
          <motion.button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer maintenant
          </motion.button>
          
          <motion.button
            className="bg-white text-gray-700 px-6 py-3 rounded-full font-medium shadow border hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            En savoir plus
          </motion.button>
        </motion.div>
        
        <motion.div
          className="mt-10 flex items-center justify-center"
          variants={itemVariants}
        >
          <div className="flex -space-x-3">
            {[...Array(4)].map((_, i) => (
              <img
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000}?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&h=150&q=80`}
                alt={`Utilisateur ${i + 1}`}
              />
            ))}
          </div>
          <p className="ml-3 text-gray-600 text-sm">
            +2300 utilisateurs actifs
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
