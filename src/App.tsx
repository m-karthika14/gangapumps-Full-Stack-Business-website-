import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GrundfosDistributorBangalore from './pages/GrundfosDistributorBangalore';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import About from './pages/About';
import Blogs from './pages/Blogs';
import NotFound from './pages/NotFound';
import Awards from './pages/Awards';
import GuidePage from './components/GuidePage';
import { GUIDES, POSTS } from './data/guides';
import { COMPARISONS, HELP_GUIDES, SUPPORT_PAGES } from './data/guides2';
import PumpSelection from './pages/PumpSelection';
import Footer from './components/Footer';
import StickyWhatsAppButton from './components/StickyWhatsAppButton';
import PopupForm from './components/PopupForm';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Router and HelmetProvider are supplied by main.tsx (browser) and entry-server.tsx (prerender).
function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <>
            <ScrollToTop />
            <div className="min-h-screen bg-cream flex flex-col justify-between relative">
              <Navbar />

              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  {[...GUIDES, ...POSTS, ...COMPARISONS, ...HELP_GUIDES, ...SUPPORT_PAGES].map((g) => (
                    <Route key={g.path} path={g.path} element={<GuidePage guide={g} />} />
                  ))}
                  <Route path="/awards" element={<Awards />} />
                  <Route path="/product/:slug" element={<ProductDetail />} />
                  <Route path="/grundfos-distributor-bangalore" element={<GrundfosDistributorBangalore />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/pump-selection" element={<PumpSelection />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />
              <PopupForm />

              <StickyWhatsAppButton />
            </div>
        </>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
