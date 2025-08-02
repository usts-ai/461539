import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Chat from '../components/Chat';
import Profile from '../components/Profile';
import Footer from '../components/Footer';

const MobileApp: React.FC = () => {
  // Animation variants
  const pageVariants = {
    initial: {
      opacity: 0,
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div 
      className="mobile-container bg-white"
      initial="initial"
      animate="animate"
      variants={pageVariants}
    >
      <Header />
      <main>
        <Hero />
        <Features />
        <Chat />
        <Profile />
      </main>
      <Footer />
    </motion.div>
  );
};

export default MobileApp;
