import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const brands = ['Nike', 'Adidas', 'Puma', 'Zara', 'H&M', 'Saint Laurent', 'Dior', 'Louis Philippe', 'Uniqlo', 'Levi\'s'];
const categories = ['MENSWEAR', 'WOMENSWEAR', 'ACCESSORIES', 'FOOTWEAR'];
const subcategories = {
  'MENSWEAR': ['Outerwear', 'Shirts', 'Trousers', 'Activewear'],
  'WOMENSWEAR': ['Dresses', 'Tops', 'Skirts', 'Outerwear'],
  'ACCESSORIES': ['Bags', 'Belts', 'Sunglasses', 'Jewelry'],
  'FOOTWEAR': ['Sneakers', 'Boots', 'Heels', 'Loafers']
};

const imageSet = [
  ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
  ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1618245472861-b2b4e88431ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
  ['https://images.unsplash.com/photo-1550614000-4b95d4e51111?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
  ['https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
  ['https://images.unsplash.com/photo-1588117305388-c2631a279f82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']
];

const adjectives = ['Premium', 'Classic', 'Modern', 'Essential', 'Vintage', 'Tailored', 'Oversized', 'Slim', 'Signature'];
const nouns = ['Jacket', 'Coat', 'Sneakers', 'T-Shirt', 'Dress', 'Bag', 'Sunglasses', 'Trousers'];

const generateProduct = (id) => {
  const brand = brands[Math.floor(Math.random() * brands.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const subs = subcategories[category];
  const subcategory = subs[Math.floor(Math.random() * subs.length)];
  
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const name = `${adjective} ${noun}`;
  
  const price = Math.floor(Math.random() * 1000) + 50;
  const isDiscounted = Math.random() > 0.8;
  const discount = isDiscounted ? Math.floor(Math.random() * 30) + 10 : 0;
  
  const images = imageSet[Math.floor(Math.random() * imageSet.length)];
  
  return {
    id: `PROD-${1000 + id}`,
    name: name,
    brand: brand,
    category: category,
    subcategory: subcategory,
    price: price,
    discount: discount,
    rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
    reviews: Math.floor(Math.random() * 500),
    description: `Experience the luxury of our ${name}, meticulously crafted by ${brand} for the modern wardrobe.`,
    features: ['Premium materials', 'True to size', 'Imported', 'Dry clean only'],
    sizes: category !== 'ACCESSORIES' ? ['S', 'M', 'L', 'XL'] : ['ONE SIZE'],
    colors: ['Black', 'White', 'Navy'],
    images: images,
    stock: Math.floor(Math.random() * 100),
    featured: Math.random() > 0.9,
    trending: Math.random() > 0.8,
    newArrival: Math.random() > 0.8
  };
};

const products = [];
for (let i = 0; i < 200; i++) {
  products.push(generateProduct(i));
}

const fileContent = `export const MOCK_PRODUCTS = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync(path.join(__dirname, '../src/services/MockData.js'), fileContent);
console.log('Successfully generated 200 products in MockData.js');
