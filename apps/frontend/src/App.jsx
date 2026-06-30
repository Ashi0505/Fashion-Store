import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Brands from './pages/Brands';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
// Newly generated pages
import Editorial from './pages/Editorial';
import Atelier from './pages/Atelier';
import Lookbook from './pages/Lookbook';
import Contact from './pages/Contact';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Faq from './pages/Faq';
import Returns from './pages/Returns';
import Shipping from './pages/Shipping';
import CareGuide from './pages/CareGuide';
import SizeGuide from './pages/SizeGuide';
import NotFound from './pages/NotFound';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="collections" element={<Shop />} />
          <Route path="womens" element={<Shop />} />
          <Route path="mens" element={<Shop />} />
          <Route path="accessories" element={<Shop />} />
          <Route path="footwear" element={<Shop />} />
          <Route path="new-arrivals" element={<Shop />} />
          <Route path="brands" element={<Brands />} />
          
          <Route path="editorial" element={<Editorial />} />
          <Route path="atelier" element={<Atelier />} />
          <Route path="lookbook" element={<Lookbook />} />
          
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="auth" element={<Auth />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="product/:id" element={<ProductDetails />} />
          
          {/* Footer & Legal */}
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="faq" element={<Faq />} />
          <Route path="returns" element={<Returns />} />
          <Route path="shipping" element={<Shipping />} />
          <Route path="care-guide" element={<CareGuide />} />
          <Route path="size-guide" element={<SizeGuide />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
