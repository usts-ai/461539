import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Profile: React.FC = () => {
  // Mock data pour l'utilisateur
  const [userData, setUserData] = useState({
    name: "Alexandre Dupont",
    email: "alex.dupont@exemple.fr",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    phone: "+33 6 12 34 56 78",
    notifications: true,
    darkMode: false,
    privacy: "amis"
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 50
      }
    }
  };

  return (
    <motion.section 
      className="py-10 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="max-w-md mx-auto">
        <motion.h2 
          className="text-2xl font-bold mb-6 text-center text-gray-800"
          variants={itemVariants}
        >
          Profil
        </motion.h2>
        
        <motion.div 
          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 p-6"
          variants={itemVariants}
        >
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <motion.img 
                src={userData.avatar} 
                alt={userData.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                whileHover={{ scale: 1.05 }}
              />
              <button 
                className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full shadow-md hover:bg-blue-600"
                aria-label="Modifier la photo de profil"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{userData.name}</h3>
            <p className="text-gray-600 text-sm">{userData.email}</p>
          </div>
          
          {/* Informations personnelles */}
          <div className="space-y-5">
            <motion.div variants={itemVariants}>
              <h4 className="font-medium text-gray-700 mb-3">Informations personnelles</h4>
              <div className="space-y-3">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-500 mb-1">Nom complet</label>
                  <input 
                    type="text"
                    id="name"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-500 mb-1">Email</label>
                  <input 
                    type="email"
                    id="email"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-gray-500 mb-1">Téléphone</label>
                  <input 
                    type="tel"
                    id="phone"
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </motion.div>
            
            {/* Paramètres */}
            <motion.div variants={itemVariants}>
              <h4 className="font-medium text-gray-700 mb-3">Paramètres</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Notifications</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={userData.notifications}
                      onChange={() => setUserData({...userData, notifications: !userData.notifications})}
                    />
                    <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${userData.notifications ? 'bg-blue-600' : ''}`}></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Mode sombre</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={userData.darkMode}
                      onChange={() => setUserData({...userData, darkMode: !userData.darkMode})}
                    />
                    <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${userData.darkMode ? 'bg-blue-600' : ''}`}></div>
                  </label>
                </div>
                
                <div>
                  <label htmlFor="privacy" className="block text-sm text-gray-700 mb-1">Confidentialité</label>
                  <select 
                    id="privacy"
                    value={userData.privacy}
                    onChange={(e) => setUserData({...userData, privacy: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="public">Public</option>
                    <option value="amis">Amis uniquement</option>
                    <option value="personne">Personne</option>
                  </select>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Boutons d'action */}
          <motion.div 
            className="mt-8 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3"
            variants={itemVariants}
          >
            <motion.button
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium shadow w-full sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Sauvegarder
            </motion.button>
            <motion.button
              className="bg-white text-gray-700 border border-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 w-full sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Annuler
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Profile;
