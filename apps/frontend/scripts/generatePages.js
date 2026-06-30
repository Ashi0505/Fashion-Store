import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pages = [
  'Editorial', 'Atelier', 'Lookbook', 'Contact', 'About', 
  'PrivacyPolicy', 'Terms', 'Faq', 'Returns', 'Shipping', 
  'CareGuide', 'SizeGuide', 'NotFound'
];

const template = (name) => `import React from 'react';
import { motion } from 'framer-motion';

const ${name} = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop min-h-[70vh]"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-display-lg text-display-lg mb-8 uppercase tracking-widest">${name.replace(/([A-Z])/g, ' $1').trim()}</h1>
        <p className="font-body-md text-on-surface-variant leading-relaxed">
          Welcome to the ${name.replace(/([A-Z])/g, ' $1').trim()} page. We are currently curating this content to provide you with the most luxurious and informative experience possible. Check back soon for updates.
        </p>
      </div>
    </motion.div>
  );
};

export default ${name};
`;

const pagesDir = path.join(__dirname, '../src/pages');

pages.forEach(page => {
  const filePath = path.join(pagesDir, `${page}.jsx`);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, template(page));
    console.log(`Created ${page}.jsx`);
  }
});
