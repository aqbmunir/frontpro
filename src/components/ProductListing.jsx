import React from 'react';

const Productlisting = () => {
  return (
    <div className="bg-white py-10 px-4">
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto gap-6">

        {/*  Left Promo Card */}
        <div className="w-full lg:w-1/4 border-[3px] border-yellow-300 rounded-xl p-2 relative flex flex-col items-center">
          {/* Yellow Discount Badge */}
          <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold text-white rounded-full w-14 h-14 flex items-center justify-center text-center leading-tight">
            Save<br />36%
          </div>

          {/* Promo Image */}
          <img
            src="https://eveen.pk/cdn/shop/products/Screenshot_20210821-110605_1.jpg?v=1714155882&width=540"
            alt="Promotional"
            className="rounded-lg object-cover max-h-[320px] w-full"
          />

          {/* Promo Text */}
          <div className="mt-2 px-2 text-center">
            <p className="text-sm text-gray-800 font-medium">
              6pcs/Set Snack Cake Dessert Food Fork, Stainless Steel Cute Creative Party Decoration Fruit Fork, Food Picks Forks For Kids
            </p>
            <div className="mt-1">
              <p className="text-red-500 font-bold text-xl">Rs.899.00</p>
              <p className="line-through text-gray-400 text-sm">Rs.1,400.00</p>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              <p><strong>Already Sold:</strong> 4100</p>
              <p><strong>Available:</strong> 200</p>
              <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                <div className="h-2 bg-yellow-400 rounded-full w-[90%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* 🛍️ Product Grid */}
        <div className="w-full lg:w-3/4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            {
              name: 'Baby Pillow Head Support Cushion',
              price: 'Rs.799.00',
              oldPrice: 'Rs.1,399.00',
              discount: '43%',
              img: 'https://eveen.pk/cdn/shop/files/65A7E81D-7615-4299-A0AD-F334BA058D4F.jpg?v=1754084611',
            },
            {
              name: 'Hanging Storage Mesh Bag',
              price: 'Rs.350.00',
              oldPrice: 'Rs.650.00',
              discount: '46%',
              img: 'https://eveen.pk/cdn/shop/files/9AC7A5B2-3E26-4DA7-A0B6-DF5647670720.jpg?v=1754083942',
            },
            {
              name: '16 Grid Wardrobe Organizer',
              price: 'Rs.1,999.00',
              oldPrice: 'Rs.2,999.00',
              discount: '33%',
              img: 'https://eveen.pk/cdn/shop/files/4A288632-3CCD-4EC2-8A9B-2DCB5ECD7241.jpg?v=1754082921',
            },
            {
              name: 'Bamboo Compartment Foil Holder',
              price: 'Rs.2,999.00',
              oldPrice: 'Rs.3,999.00',
              discount: '25%',
              img: 'https://eveen.pk/cdn/shop/files/A0409353-0B35-42EB-90F7-32577E81FB75.jpg?v=1753823660',
            },
            {
              name: 'Desktop Cotton Swabs Organizer',
              price: 'Rs.1,999.00',
              oldPrice: 'Rs.2,999.00',
              discount: '33%',
              img: 'https://eveen.pk/cdn/shop/files/735817CE-82E4-42A5-A6A5-E512988CD669.jpg?v=1753822781',
            },
            {
              name: 'Non Slip Burner Stand',
              price: 'Rs.799.00',
              oldPrice: 'Rs.1,399.00',
              discount: '43%',
              img: 'https://eveen.pk/cdn/shop/files/1CE827B3-F279-4AE2-A37D-4375E95DD372.jpg?v=1753653324',
            },
            {
              name: 'Refileable saltt',
              price: 'Rs.799.00',
              oldPrice: 'Rs.1,399.00',
              discount: '38%',
              img: 'https://eveen.pk/cdn/shop/files/FD9A5D04-921E-43EA-9262-F758D8B8B094.jpg?v=1753652627',
            },
            {
              name: 'Seasoning Jar Set With Lid...',
              price: 'Rs.799.00',
              oldPrice: 'Rs.1,399.00',
              discount: '45%',
              img: 'https://eveen.pk/cdn/shop/files/5BCC1B9F-42A3-4A82-B4A9-60F7D22BC0AC.jpg?v=1753651362',
            },
          ].map((product, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-4 relative group overflow-hidden">
              <div className="absolute top-2 left-2 bg-yellow-400 text-xs font-bold text-white rounded-full w-8 h-8 flex items-center justify-center z-10">
                {product.discount}
              </div>
              <img src={product.img} alt={product.name} className="mx-auto mb-3 h-40 object-contain" />
              <h3 className="text-sm font-medium text-gray-800 mb-1 truncate">
                {product.name}
              </h3>
              <div className="mb-2">
                <p className="text-red-500 font-bold text-sm">{product.price}</p>
                <p className="text-gray-400 text-xs line-through">{product.oldPrice}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 flex justify-center gap-4 text-sm text-gray-600 font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                <button className="hover:text-black">👁 View</button>
                <button className="hover:text-black">❤️ Wishlist</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Productlisting;
