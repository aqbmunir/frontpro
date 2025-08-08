import React, { useState } from 'react';
import { RxDropdownMenu } from "react-icons/rx";
import { MdKeyboardArrowRight } from "react-icons/md";
const Header = () => {
  const images = [
    'https://eveen.pk/cdn/shop/files/IMG_3067.png?v=1747770355&width=1600',
    'https://eveen.pk/cdn/shop/files/IMG_3070.png?v=1747770401&width=720',
    'https://eveen.pk/cdn/shop/files/IMG_3068.png?v=1747770426&width=720',
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // for main dropdowns
  const [openSubDropdown, setOpenSubDropdown] = useState(null); // for submenus

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      {/* 🔶 Yellow Sale Banner */}
      <header className="bg-yellow-400 text-center py-3.5">
        <p className="text-xl font-bold animate-pulse text-black">
          🎉 Summer sale is live upto 70% OFF 🎉
        </p>
      </header>

      {/* 📞 Contact Info */}
      <div className="bg-white border-b border-gray-200 text-sm px-4 py-2 flex justify-between items-center">
        <div className="text-gray-700">
          ☎️ +92 335-8544254 | 📧 eveendotpk@gmail.com
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:underline">📍 Store Location</a>
          <a href="#" className="hover:underline">Sign In or Register</a>
        </div>
      </div>

      {/* 🔍 Logo + Search Bar */}
      <div className="bg-white px-4 py-4 relative max-w-7xl mx-auto flex items-center justify-between">
  {/* Logo Section */}
  <div className="flex items-center">
    <img
      src="https://eveen.pk/cdn/shop/files/logo_94a8b223-deab-4122-b823-38fd49b52dde_400x.png?v=1671623025"
      alt="eveen.pk"
      className="h-12"
    />
  </div>

  {/* Search Bar Centered */}
  <div className="absolute left-1/2 transform -translate-x-1/2 w-[480px]">
    <div className="flex border border-yellow-400 rounded-full overflow-hidden">
      <input
        type="text"
        placeholder="Search for products..."
        className="flex-grow px-4 py-2 text-gray-700 text-sm focus:outline-none"
      />
      <button className="bg-yellow-400 px-4 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-black"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
          />
        </svg>
      </button>
    </div>
  </div>

  {/* Right Side Icons */}
  <div className="flex items-center gap-6">
    {/* Notification */}
    <button className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1h6z"
        />
      </svg>
    </button>

    

    {/* Wishlist */}
    <button className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-black"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12.1 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.78-3.4 6.86-8.65 11.54l-1.25 1.31z" />
      </svg>
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        0
      </span>
    </button>

    {/* Cart */}
    <button className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-700"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1 2h13m-6 4a1 1 0 100-2 1 1 0 000 2zm-6 0a1 1 0 100-2 1 1 0 000 2z"
        />
      </svg>
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        0
      </span>
    </button>
  </div>
</div>


      {/* 🧭 Navigation Bar with Sidebar Button */}
      <div className="bg-white shadow border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center">
          {/* All Departments Button */}
          <div>
            <button
              onClick={toggleSidebar}
              className="bg-yellow-400 text-black font-bold px-4 py-2 rounded shadow"
            ><div className='flex gap-2'>

              <RxDropdownMenu  className='flex my-1'/> All Departments
            </div>
            </button>
          </div>

          {/* Navbar Links */}
          <ul className="flex gap-8 ml-8 text-gray-700 font-semibold text-sm">
            <li><a href="#" className="hover:text-blue-600">Home</a></li>
            <li><a href="#" className="hover:text-blue-600">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600">Eveen Organic</a></li>
            <li><a href="#" className="hover:text-blue-600">Best Sellers</a></li>
          </ul>
        </div>

        {/* Sidebar Dropdown */}
        {sidebarOpen && (
          <div className="bg-white p-4 w-full max-w-[260px] absolute z-50 shadow-lg">
            <ul className="space-y-2">
              {/* HOME & LIVING */}
              <li
                onMouseEnter={() => setOpenDropdown('home')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      HOME & LIVING <MdKeyboardArrowRight className='flex my-1.5 ' />
                    </div>
                  </button>
                  {openDropdown === 'home' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Bathroom Interiors</li>
                      <li
                        onMouseEnter={() => setOpenSubDropdown('home-more')}
                        onMouseLeave={() => setOpenSubDropdown(null)}
                      >
                        <div className="relative">
                          <span className="flex items-center justify-between cursor-pointer hover:bg-gray-100 px-2 py-1">
                            More <MdKeyboardArrowRight className='flex my-1.5' />
                          </span>
                          {openSubDropdown === 'home-more' && (
                            <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                              <li className="hover:bg-gray-100 px-2 py-1">Bath Mats</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Bathroom Shelves</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Soap Dispenser</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Soap Holders</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Cleaning Gadgets</li>
                            </ul>
                          )}
                        </div>
                      </li>
                      <li className="hover:bg-gray-100 px-2 py-1">Travel Essentials</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Lightning</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Portable Fan</li>
                    </ul>
                  )}
                </div>
              </li>
              {/* KITCHEN ESSENTIALS */}
              <li
                onMouseEnter={() => setOpenDropdown('kitchen')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      KITCHEN ESSENTIALS <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'kitchen' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Cookware & Bakeware</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Utensils Holders</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Storage Organizer</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Food Storage</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Oil Containers</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Drinkware</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Popsicle & Ice Mold</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Cups $ Mugs</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Serveware</li>
                    </ul>
                  )}
                </div>
              </li>
              {/* HOUSEHOLD */}
              <li className="font-semibold">HOUSEHOLD</li>
              {/* ORGANIZER */}
              <li
                onMouseEnter={() => setOpenDropdown('organizer')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      ORGANIZER <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'organizer' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Kitchen Organizer</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Bathroom Organizer</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Makeup Organizer</li>
                    </ul>
                  )}
                </div>
              </li>
      
              {/* KIDS */}
              <li
                onMouseEnter={() => setOpenDropdown('kids')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      KIDS <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'kids' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Baby Care</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Plush Toys</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Toys</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Baby Seats</li>

                    </ul>
                  )}
                </div>
              </li>

              

              {/* PARTY SUPPLY */}
              <li
                onMouseEnter={() => setOpenDropdown('party')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      PARTY SUPPLY<MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'party' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Anniversary Deal</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Party porps</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Cake topper</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Birthday/Anniversary deals</li>

                    </ul>
                  )}
                </div>
              </li>
              
              {/* MEN */}
              <li
                onMouseEnter={() => setOpenDropdown('men')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      MEN <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'men' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Accsssories</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Apparel</li>
                      <li
                        onMouseEnter={() => setOpenSubDropdown('men-jackets')}
                        onMouseLeave={() => setOpenSubDropdown(null)}
                      >
                        <div className="relative">
                          <span className="flex items-center justify-between cursor-pointer hover:bg-gray-100 px-2 py-1">
                            Jackets <MdKeyboardArrowRight className='flex my-1.5' />
                          </span>
                          {openSubDropdown === 'men-jackets' && (
                            <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                              <li className="hover:bg-gray-100 px-2 py-1">Jacket </li>
                              <li className="hover:bg-gray-100 px-2 py-1">Sweat Shirt</li>
                              

                            </ul>
                          )}
                        </div>
                      </li>
                      
                      

                    </ul>
                  )}
                </div>
              </li>
              
              {/* WOMEN */}
              <li
                onMouseEnter={() => setOpenDropdown('women')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      WOMEN <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'women' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Bags</li>
                      <li
                        onMouseEnter={() => setOpenSubDropdown('women-bags')}
                        onMouseLeave={() => setOpenSubDropdown(null)}
                      >
                        <div className="relative">
                          <span className="flex items-center justify-between cursor-pointer hover:bg-gray-100 px-2 py-1">
                            Crossbody bag <MdKeyboardArrowRight className='flex my-1.5' />
                          </span>
                          {openSubDropdown === 'women-bags' && (
                            <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                              <li className="hover:bg-gray-100 px-2 py-1">Crossbody bag</li>
                              

                            </ul>
                          )}
                        </div>
                      </li>
                      <li className="hover:bg-gray-100 px-2 py-1">Apparel</li>
                      <li
                        onMouseEnter={() => setOpenSubDropdown('women-apparel')}
                        onMouseLeave={() => setOpenSubDropdown(null)}
                      >
                        <div className="relative">
                          <span className="flex items-center justify-between cursor-pointer hover:bg-gray-100 px-2 py-1">
                            Apparel <MdKeyboardArrowRight className='flex my-1.5' />
                          </span>
                          {openSubDropdown === 'women-apparel' && (
                            <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                              <li className="hover:bg-gray-100 px-2 py-1">Jeans</li>
                              <li className="hover:bg-gray-100 px-2 py-1">T-shirt</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Night Wear</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Crop Hoodie</li>
                              <li className="hover:bg-gray-100 px-2 py-1">Couple</li>

                            </ul>
                          )}
                        </div>
                      </li>
                      <li className="hover:bg-gray-100 px-2 py-1">Jewellery</li>
                      

                    </ul>
                  )}
                </div>
              </li>

              {/* MOBILE */}
              <li
                onMouseEnter={() => setOpenDropdown('mobile')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      MOBILE <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'mobile' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Mobile Backcovers</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Mobile Holders</li>
                      

                    </ul>
                  )}
                </div>
              </li>

              {/* BEAUTY */}
              <li
                onMouseEnter={() => setOpenDropdown('beauty')}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="relative">
                  <button className="w-full text-left font-semibold">
                    <div className='flex gap-1 justify-between'>
                      BEAUTY <MdKeyboardArrowRight className='flex my-1.5' />
                    </div>
                  </button>
                  {openDropdown === 'beauty' && (
                    <ul className="absolute left-full top-0 bg-white text-black shadow-lg p-2 w-48">
                      <li className="hover:bg-gray-100 px-2 py-1">Makeup</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Face care</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Makeup Pouch</li>
                      <li className="hover:bg-gray-100 px-2 py-1">Hair Styling Tools</li>

                    </ul>
                  )}
                </div>
              </li>
              <li className="font-semibold">PRINTED SUIT</li>
              <li className="font-semibold">SALE</li>
              
              
          
            </ul>
          </div>
        )}
      </div>

      {/* 🎞️ Image Slider */}
      <div className="relative w-full max-w-7xl mx-auto mt-6 overflow-hidden rounded-lg shadow">
        <img
          src={images[currentImageIndex]}
          alt={`Slide ${currentImageIndex + 1}`}
          className="w-full h-64 object-cover transition-all duration-700"
        />
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full ${currentImageIndex === index ? 'bg-yellow-400' : 'bg-white'} border border-yellow-400`}
            />
          ))}
        </div>
      </div>

      {/* 🛒 Welcome Section */}
      <section className="max-w-7xl mx-auto mt-10 px-4">
        {/* Text Content */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome to Eveen.pk: <br />
            Best Online Shopping Store in Pakistan
          </h2>
          <p className="mt-4 text-gray-700 max-w-3xl">
            Looking for the best <a href="#" className="text-blue-600 underline">online shopping store in Pakistan</a>? 
            Your search ends here at Eveen.pk, where we offer a seamless online shopping experience for a wide range of products, 
            from home gadgets to exquisite home decoration items. ...
          </p>
          <a href="#" className="mt-4 inline-block text-blue-600 underline">Read more</a>
        </div>

        {/* Product Promo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <img
            src="https://eveen.pk/cdn/shop/files/1.png?v=1672080831&width=540"
            alt="Comfortable Sleepwear"
            className="rounded-lg shadow-md"
          />
          <img
            src="https://eveen.pk/cdn/shop/files/Small-Banner-2.png?v=1672340510&width=540"
            alt="Advance Life Gadgets"
            className="rounded-lg shadow-md"
          />
          <img
            src="https://eveen.pk/cdn/shop/files/3.png?v=1672080847&width=540"
            alt="Suffer Se Safar Tak"
            className="rounded-lg shadow-md"
          />
          <img
            src="https://eveen.pk/cdn/shop/files/Eveen-Banner-3-C1-Final.jpg?v=1662347166"
            alt="Organize to Minimize"
            className="rounded-lg shadow-md"
          />
        </div>
      </section>
    </>
  );
};

export default Header;
