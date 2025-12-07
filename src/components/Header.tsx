import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGetInvolvedOpen, setIsGetInvolvedOpen] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Events', path: '/events' },
    { 
      name: 'Get Involved', 
      path: '/get-involved',
      dropdown: [
        { name: 'Children', path: '/children' },
        { name: 'Youths', path: '/youth' },
        { name: 'Adults', path: '/adults' }
      ]
    },
    { 
      name: 'Media', 
      path: '/media',
      dropdown: [
        { name: 'Audio Messages', path: '/media' },
        { name: 'Video Messages', path: '/media' }
      ]
    },
    { name: 'Giving', path: '/giving' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo - FIXED */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center">

              <img
                src="/assets/wgc.png"
                alt="WGC Logo"
                className="h-12 w-auto object-contain drop-shadow-md"
              />

            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <div
                    className="flex items-center space-x-1 cursor-pointer"
                    onMouseEnter={() =>
                      item.name === 'Get Involved'
                        ? setIsGetInvolvedOpen(true)
                        : setIsMediaOpen(true)
                    }
                    onMouseLeave={() =>
                      item.name === 'Get Involved'
                        ? setIsGetInvolvedOpen(false)
                        : setIsMediaOpen(false)
                    }
                  >
                    <Link
                      to={item.path}
                      className={`text-gray-700 hover:text-[#050E3C] transition-colors duration-200 font-medium ${
                        isActive(item.path) ? 'text-[#050E3C]' : ''
                      }`}
                    >
                      {item.name}
                    </Link>
                    <ChevronDown className="w-4 h-4 text-gray-500" />

                    {/* Dropdown */}
                    <AnimatePresence>
                      {((item.name === 'Get Involved' && isGetInvolvedOpen) ||
                        (item.name === 'Media' && isMediaOpen)) && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 border"
                        >
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.name}
                              to={dropdownItem.path}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#050E3C] hover:text-white transition-colors duration-200"
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`text-gray-700 hover:text-[#050E3C] transition-colors duration-200 font-medium ${
                      isActive(item.path) ? 'text-[#050E3C]' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-[#050E3C] focus:outline-none focus:ring-2 focus:ring-[#050E3C]"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t"
            >
              {navItems.map((item) => (
                <div key={item.name} className="py-2">
                  <Link
                    to={item.path}
                    className={`block text-gray-700 hover:text-[#050E3C] transition-colors duration-200 font-medium ${
                      isActive(item.path) ? 'text-[#050E3C]' : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>

                  {item.dropdown && (
                    <div className="ml-4 mt-2 space-y-2">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className="block text-sm text-gray-600 hover:text-[#050E3C] transition-colors duration-200"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
