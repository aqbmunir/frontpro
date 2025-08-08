import React from 'react';

const Footer = () => {
  return (
    <>
      {/*  Signup Section */}
      <section className="bg-yellow-400 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-gray-800 w-full md:w-2/3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth="1.5"
              stroke="currentColor" className="w-10 h-10 text-gray-800">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M3.75 3L21 12l-17.25 9V13.5L15 12 3.75 10.5V3z" />
            </svg>
            <div>
              <h2 className="text-xl font-semibold">Sign up to <span className="block">Newsletter</span></h2>
              <p className="text-sm mt-1">
                and receive <span className="font-bold">updates on special promotions, gift ideas, sales and more.</span>
              </p>
            </div>
          </div>
          <form className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-gray-700 rounded-l-full px-5 py-3 w-full md:w-72 text-sm focus:outline-none"
            />
            <button type="submit"
              className="bg-gray-800 text-white px-6 py-3 rounded-r-full text-sm hover:bg-black">
              Subscribe
            </button>
          </form>
        </div>
      </section>
      <footer className="bg-white text-gray-800 border-t mt-10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <img src="https://eveen.pk/cdn/shop/files/logo_94a8b223-deab-4122-b823-38fd49b52dde_400x.png?v=1671623025"
              alt="eveen.pk" className="h-12 mb-2" />
            <p className="text-sm">yahan sab behtar hai</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Customer Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Exchange Policy</a></li>
              <li><a href="#" className="hover:underline">Advance Payment Policy</a></li>
              <li><a href="#" className="hover:underline">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>🕒 Mon - Sun / 9:00 AM - 11:00 PM</li>
              <li>✉️ eveendotpk@gmail.com</li>
              <li>☎️ +92 335-8544254</li>
            </ul>
          </div>
        </div>
        <div className="bg-gray-100 text-center py-4 text-sm">
          © 2025 <strong>eveen.pk</strong>, All Rights Reserved
        </div>
      </footer>
    </>
  );
};

export default Footer;
