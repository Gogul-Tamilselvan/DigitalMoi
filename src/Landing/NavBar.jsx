import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const auth = getAuth();
  const navigate = useNavigate(); // React Router hook for navigation

  // Monitor scroll state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user); // Set logged-in state based on user existence
    });

    return () => unsubscribe();
  }, [auth]);

  const handleLogout = () => {
    signOut(auth).catch((error) => {
      console.error('Error during logout:', error);
    });
  };

  const handleLoginRedirect = () => {
    navigate('/signup'); // Redirect to the signup page
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <span
              className={`text-2xl font-bold ${
                isScrolled ? 'text-purple-600' : 'text-white'
              }`}
            >
              DigitalMoi
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['About', 'Services', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigate(`/${item.toLowerCase()}`)} // Navigate to sections
                className={`${
                  isScrolled
                    ? 'text-gray-600 hover:text-purple-600'
                    : 'text-white hover:text-gray-300'
                } transition-colors duration-300`}
              >
                {item}
              </button>
            ))}
            {/* Login/Logout Button */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className={`${
                  isScrolled
                    ? 'text-gray-600 hover:text-purple-600'
                    : 'text-white hover:text-gray-300'
                } transition-colors duration-300`}
              >
                Logout
              </button>
            ) : (
              <button
                onClick={handleLoginRedirect}
                className={`${
                  isScrolled
                    ? 'text-gray-600 hover:text-purple-600'
                    : 'text-white hover:text-gray-300'
                } transition-colors duration-300`}
              >
                Signup
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${isScrolled ? 'text-gray-600' : 'text-white'}`}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['About', 'Services', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigate(`/${item.toLowerCase()}`)} // Navigate to sections
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-purple-600 hover:bg-gray-50"
              >
                {item}
              </button>
            ))}
            {/* Mobile Login/Logout Button */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-purple-600 hover:bg-gray-50"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={handleLoginRedirect}
                className="block w-full text-left px-3 py-2 text-gray-600 hover:text-purple-600 hover:bg-gray-50"
              >
                Signup
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
