import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-jute-dark text-jute-cream py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🌿 EcoJute</h3>
            <p className="text-gray-300">Premium sustainable jute bags for a greener tomorrow.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📧 hello@ecojute.com</li>
              <li>📞 +1 (800) 555-JUTE</li>
              <li>📍 123 Green Street, CA</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition">🌿 Instagram</a>
              <a href="#" className="text-gray-300 hover:text-white transition">🧵 Facebook</a>
              <a href="#" className="text-gray-300 hover:text-white transition">📌 Pinterest</a>
            </div>
          </div>
        </div>
        <div className="border-t border-jute-brown pt-8 text-center text-gray-400">
          <p>© 2025 EcoJute — Sustainable Jute Bags. #GoJute #EcoFriendlyLiving</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;