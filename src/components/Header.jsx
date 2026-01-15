import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Commander', path: '/commander' },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo avec imprimante */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Logo imprimante SVG */}
            <div className="relative w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              {/* Imprimante SVG */}
              <svg 
                className="w-7 h-7 text-white" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                {/* Corps de l'imprimante */}
                <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z" />
                {/* Feuille qui sort (optionnel) */}
                <path 
                  d="M18 15h-5v2h5v-2z" 
                  className="text-blue-200"
                  fill="currentColor"
                />
              </svg>
              
              {/* Petite feuille qui sort (animation) */}
              <div className="absolute -right-1 -top-1">
                <svg 
                  className="w-4 h-4 text-blue-300 animate-pulse" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z" />
                </svg>
              </div>
            </div>
            
            {/* Texte */}
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-800 leading-tight">
                PFE<span className="text-blue-600">Print</span>
              </span>
              <span className="text-xs text-gray-500 font-medium tracking-wide">
                Impression Pro
              </span>
            </div>
          </Link>

          {/* Menu desktop */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative ${
                  location.pathname === item.path
                    ? 'text-blue-700 font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-700 after:animate-underline'
                    : 'text-gray-700 hover:text-blue-600 after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-400 hover:after:w-full after:transition-all after:duration-300'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Menu mobile button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-blue-100 text-blue-700 font-bold border-l-4 border-blue-700'
                    : 'text-gray-800 hover:bg-blue-50 hover:text-blue-600 hover:font-medium hover:border-l-4 hover:border-blue-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;