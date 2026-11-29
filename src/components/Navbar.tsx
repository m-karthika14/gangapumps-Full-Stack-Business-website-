import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  

  // Hide while scrolling down, show again when scrolling up or near the top
  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsVisible(y < 80 || y < lastY);
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Pump Selection', path: '/pump-selection' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'About us', path: '/about' },
    { name: 'Guides', path: '/blogs' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
      aria-label="Main Navigation"
    >
      <div
        className={`relative w-full h-24 sm:h-28 md:h-32 lg:h-40 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          isMobileMenuOpen ? 'bg-dark/50 backdrop-blur-sm' : ''
        }`}
      >
        <div className="flex items-center justify-between h-full relative">
          {/* Logo */}
          <Link to="/" className="z-20">
            <img
              src="/new.avif"
              alt="Ganga Electrical & Hardwares Logo"
              className="h-16 sm:h-20 lg:h-28 object-contain drop-shadow-[0_0_5px_rgba(221,168,83,0.7)] ml-[-20px] sm:ml-0"

              loading="eager"
              width={140}
              height={80}
            />
          </Link>

          {/* Desktop Links */}
          <ul
            className="hidden md:flex items-center space-x-4 lg:space-x-7 px-6 py-3 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
              bg-white/90 backdrop-blur-xl border border-white/60 shadow-lg"
          >
            {navLinks.map(({ name, path }) => (
              <li key={name}>
                <Link
                  to={path}
                  className={`font-inter text-base lg:text-lg font-semibold whitespace-nowrap relative transition-all duration-200 text-black hover:text-black/80`}
                >
                  {name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#FFDC60] transform transition-transform duration-200 ${
                      location.pathname === path
                        ? 'scale-x-100'
                        : 'scale-x-0 hover:scale-x-100'
                    }`}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Toggle */}
          <div className="md:hidden z-30">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-black hover:text-black/80 transition-all duration-300
                         bg-white/10 backdrop-blur-sm p-2 rounded-lg border border-white/20
                         shadow-lg hover:bg-white/20 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="transition-transform duration-300 rotate-90" />
              ) : (
                <Menu size={24} className="transition-transform duration-300 rotate-0" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 z-20 transition-all duration-500 ease-in-out ${
            isMobileMenuOpen
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="px-4 pb-4">
            <div className="bg-white/90 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl overflow-hidden animate-zoom-in">
              <ul className="p-2 space-y-1">
                {navLinks.map(({ name, path }) => (
                  <li key={name}>
                    <Link
                      to={path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block font-inter text-base font-semibold py-3 px-4 rounded-lg transition-all duration-200 ${
                        location.pathname === path ? 'text-black bg-white/20 shadow-md' : 'text-black hover:text-black/80'
                      }`}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;
