import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-20">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif text-secondary mb-4">AlHijab</h3>
            <p className="text-gray-400">Premium Islamic fashion for the modern woman.</p>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/shop?category=hijabs" className="hover:text-primary transition">Hijabs</a></li>
              <li><a href="/shop?category=abayas" className="hover:text-primary transition">Abayas</a></li>
              <li><a href="/shop?category=accessories" className="hover:text-primary transition">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition">Shipping</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition">Facebook</a></li>
              <li><a href="#" className="hover:text-primary transition">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition">Newsletter</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2024 AlHijab. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
