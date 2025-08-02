import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Chat: React.FC = () => {
  // Mock data pour les contacts et messages
  const contacts = [
    { id: 1, name: 'Sophie Martin', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', status: 'En ligne', lastMessage: 'Bonjour, comment vas-tu ?' },
    { id: 2, name: 'Thomas Dubois', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', status: 'En ligne', lastMessage: 'As-tu reçu mon document ?' },
    { id: 3, name: 'Julie Leroy', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', status: 'Hors ligne', lastMessage: 'Merci pour ton aide hier' },
  ];

  const messages = [
    { id: 1, senderId: 2, text: "Bonjour ! Comment avance le projet ?", time: "10:30" },
    { id: 2, senderId: 0, text: "Bonjour Thomas ! Tout se passe bien. J'ai presque terminé la première phase.", time: "10:32" },
    { id: 3, senderId: 2, text: "Super ! Est-ce que tu peux me partager les derniers documents ?", time: "10:35" },
    { id: 4, senderId: 0, text: "Bien sûr, je t'envoie ça dans un instant.", time: "10:36" },
  ];

  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [messageText, setMessageText] = useState("");

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  const messageVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3
      }
    })
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    // Dans un vrai app, ici on enverrait le message au backend
    // Pour la démo, on ne fait rien
    setMessageText("");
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
          Messages
        </motion.h2>
        
        <motion.div 
          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
          variants={itemVariants}
        >
          {/* En-tête de chat */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 flex items-center">
            <img
              src={selectedContact.avatar}
              alt={selectedContact.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-white"
            />
            <div className="ml-3">
              <h3 className="font-medium">{selectedContact.name}</h3>
              <p className="text-xs text-blue-100">{selectedContact.status}</p>
            </div>
            <div className="ml-auto flex space-x-2">
              <button className="p-2 hover:bg-white hover:bg-opacity-10 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </button>
              <button className="p-2 hover:bg-white hover:bg-opacity-10 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Corps des messages */}
          <div className="h-80 overflow-y-auto p-4 bg-gray-50">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                className={`flex ${msg.senderId === 0 ? 'justify-end' : 'justify-start'} mb-3`}
                custom={i}
                variants={messageVariants}
              >
                {msg.senderId !== 0 && (
                  <img 
                    src={selectedContact.avatar} 
                    alt={selectedContact.name} 
                    className="w-8 h-8 rounded-full mr-2 self-end"
                  />
                )}
                <div 
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    msg.senderId === 0 
                      ? 'bg-blue-500 text-white rounded-br-none' 
                      : 'bg-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`text-xs mt-1 block ${msg.senderId === 0 ? 'text-blue-100' : 'text-gray-500'}`}>
                    {msg.time}
                  </span>
                </div>
                {msg.senderId === 0 && (
                  <div className="w-8 h-8 rounded-full ml-2 self-end flex-shrink-0" />
                )}
              </motion.div>
            ))}
          </div>
          
          {/* Barre de saisie de message */}
          <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-3 flex">
            <button 
              type="button" 
              className="p-2 text-gray-500 hover:text-blue-500"
              aria-label="Joindre un fichier"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Écrivez votre message..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 mx-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <motion.button 
              type="submit" 
              className="bg-blue-500 text-white p-2 rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={!messageText.trim()}
              aria-label="Envoyer le message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </motion.button>
          </form>
        </motion.div>
        
        {/* Liste des contacts récents */}
        <motion.div 
          className="mt-6"
          variants={itemVariants}
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Conversations récentes</h3>
          <div className="space-y-2">
            {contacts.map(contact => (
              <motion.div
                key={contact.id}
                className={`flex items-center p-3 rounded-lg cursor-pointer ${
                  selectedContact.id === contact.id 
                    ? 'bg-blue-50 border-l-4 border-blue-500' 
                    : 'bg-white hover:bg-gray-50'
                }`}
                onClick={() => setSelectedContact(contact)}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <div className="relative">
                  <img 
                    src={contact.avatar} 
                    alt={contact.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {contact.status === 'En ligne' && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
                  )}
                </div>
                <div className="ml-3 flex-1 overflow-hidden">
                  <h4 className="font-medium text-gray-800">{contact.name}</h4>
                  <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
                </div>
                <div className="text-xs text-gray-400">11:42</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Chat;
