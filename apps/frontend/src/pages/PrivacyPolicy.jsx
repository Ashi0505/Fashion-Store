import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop min-h-[70vh]"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-display-lg text-display-lg mb-8 uppercase tracking-widest">Privacy Policy</h1>
        <p className="font-body-md text-on-surface-variant leading-relaxed">
          Welcome to the Privacy Policy page. We are currently curating this content to provide you with the most luxurious and informative experience possible. Check back soon for updates.
        </p>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;
