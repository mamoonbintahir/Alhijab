import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function Header() {
  const { cart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-light border-b-2 border-secondary shadow-sm sticky top-0 z-50">
      <div className="container-max section-padding py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-4xl font-serif text-primary hover:text-opacity-80 transition">
              AlHijab
            </h1>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="text-dark hover:text-primary transition font-medium">
              Home
            </Link>
            <Link to="/shop" className="text-dark hover:text-primary transition font-medium">
              Shop
            </Link>
            <Link to="/about" className="text-dark hover:text-primary transition font-medium">
              About
            </Link>
          </nav>

          {/* Cart Button */}
          <div className="flex items-center gap-4">
            <Link to="/cart">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </motion.button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden flex flex-col gap-4 mt-4 pt-4 border-t border-secondary"
          >
            <Link
              to="/"
              className="text-dark hover:text-primary transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-dark hover:text-primary transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-dark hover:text-primary transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
