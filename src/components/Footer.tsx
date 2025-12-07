import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050E3C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo + Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/assets/wgc.png"
                alt="WGC Logo"
                className="w-14 h-auto object-contain drop-shadow-lg"
              />
            </div>

            <p className="text-gray-300 mb-4">
              A community of faith, hope, and love. Join us as we grow together in Christ.
            </p>

            <div className="flex space-x-4 mt-4">
              <a href="https://web.facebook.com/WaterGateChurch/" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/watergatechurch/" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://x.com/watergatechurch" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@TheWatergateChurchGlobal" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/media" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Sermons
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ministries</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/children" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Star Seeds & Destiny Arrows
                </Link>
              </li>
              <li>
                <Link to="/youth" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Singles' Interactive Forum
                </Link>
              </li>
              <li>
                <Link to="/adults" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Aquila and Priscilla
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-300" />
                <span className="text-gray-300">Jendol/GTB Street, Idiroko Road, Sango-Ota</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-300" />
                <span className="text-gray-300">+234 810 284 8784</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-300" />
                <span className="text-gray-300">watergatechurch@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {currentYear} WaterGate Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
