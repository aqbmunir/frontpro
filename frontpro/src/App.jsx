import React from 'react';
import Footer from './components/Footer'; // ✅ Import your Footer component

const App = () => {
  return (
    <div>
      {/* Your yellow banner */}
      <header className="bg-yellow-400 text-center py-3.5">
        <p className="text-xl font-bold animate-pulse text-black">
          🎉 Summer sale is live upto 70% OFF 🎉
        </p>
      </header>

      {/* Contact Row */}
      <div className="bg-white border-b border-gray-200 text-sm px-4 py-2 flex justify-between items-center">
        <div className="text-gray-700">
          📞 +92 300 1234567 | 📧 support@yourstore.com
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">📍 Store Location</a>
          <a href="#" className="hover:underline">Sign In or Register</a>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white px-4 py-4 flex justify-center">
        <div className="flex w-full max-w-md border border-yellow-400 rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search..."
            className="flex-grow px-3 py-1.5 text-gray-700 text-sm focus:outline-none"
          />
          <button className="bg-yellow-400 px-3 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-black"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white px-4 py-3 shadow border-t border-gray-100">
        <ul className="flex justify-center gap-8 text-gray-700 font-semibold text-sm">
          <li><a href="#" className="hover:text-blue-600 transition">Home</a></li>
          <li><a href="#" className="hover:text-blue-600 transition">About Us</a></li>
          <li><a href="#" className="hover:text-blue-600 transition">Eveen Organic</a></li>
          <li><a href="#" className="hover:text-blue-600 transition">Best Sellers</a></li>
        </ul>
      </nav>

      {/* ✅ Add Footer here */}
      <footer className="bg-white text-gray-800 border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div>
          <img src="your-logo.png" alt="eveen.pk" className="h-12 mb-2" />
          <p className="text-sm">yahan sab behtar hai</p>
          <div className="flex gap-4 mt-4">
            <a href="#"><i className="fab fa-facebook-f text-2xl"></i></a>
            <a href="#"><i className="fab fa-instagram text-2xl"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About Us</a></li>
          </ul>
        </div>

        {/* Customer Services */}
        <div>
          <h4 className="font-bold text-lg mb-3">Customer Services</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Exchange Policy</a></li>
            <li><a href="#" className="hover:underline">Advance Payment Policy</a></li>
            <li><a href="#" className="hover:underline">Terms of Service</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li>🕒 Mon - Sun / 9:00 AM - 11:00 PM</li>
            <li>✉️ eveendotpk@gmail.com</li>
            <li>📞 +92 335-8544254</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-100 text-center py-4 text-sm">
        © 2025 <strong>eveen.pk</strong>, All Rights Reserved
      </div>
    </footer>
       
    </div>
  );
};

export default App;
