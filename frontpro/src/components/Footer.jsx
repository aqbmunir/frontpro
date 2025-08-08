import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div>
          <img src="https://eveen.pk/cdn/shop/files/logo_94a8b223-deab-4122-b823-38fd49b52dde_400x.png?v=1671623025" alt="eveen.pk" className="h-12 mb-2" />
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
  );
};

export default Footer;
