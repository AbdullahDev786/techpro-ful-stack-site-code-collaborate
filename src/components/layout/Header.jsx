import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={(e) => { if (window.location.pathname === '/') { window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">TP</div>
              <div className="text-2xl font-extrabold text-gray-900 tracking-tight">TechPro</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-3 items-center">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100" onClick={() => { if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              Home
            </Link>
            <Link to="/services" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              Services
            </Link>
            <Link to="/academy" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              Academy
            </Link>
            <Link to="/team" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              Team
            </Link>
            <Link to="/beginners" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              Beginners
            </Link>
            <Link to="/contact" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/academy"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Academy
              </Link>
              <Link
                to="/team"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Team
              </Link>
              <Link
                to="/beginners"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Beginners
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 w-full text-left"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/contact"
                className="block w-full bg-blue-600 text-white px-3 py-2 rounded-md text-base font-medium hover:bg-blue-700 mt-2"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
