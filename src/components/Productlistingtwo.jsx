import React from "react";
import { useNavigate } from "react-router-dom";

const Produuctlistingtwo = () => {
  const navigate = useNavigate();

  const categories = [
    "Kitchen Essentials",
    "Jewellery",
    "Beauty",
    "Home & Living",
    "Party Supply",
    "Mobile Accessories",
    "Eveen Organics",
  ];

  const productsLeft = [
    {
      id: 1,
      name: "Translucent Meatball Maker...",
      price: "Rs.1599",
      oldPrice: "Rs.2250",
      discount: "29%",
      img: "https://eveen.pk/cdn/shop/files/4C203229-6EF4-45E1-BD78-82BA2DB1CE8F.jpg?v=1744817196",
    },
    {
      id: 2,
      name: "Foldable Fruit Drain Basket...",
      price: "Rs.1599",
      oldPrice: "Rs.2250",
      discount: "36%",
      img: "https://eveen.pk/cdn/shop/files/C14B8055-A774-4F32-BE41-B82BC20FE31D.jpg?v=1745844672",
    },
    {
      id: 3,
      name: "Multifunctional Electric Hot Pot...",
      price: "Rs.499",
      oldPrice: "Rs.899",
      discount: "44%",
      img: "https://eveen.pk/cdn/shop/files/9B9D414E-E904-49CA-818C-255B5FF97A63.webp?v=1743244783&width=360",
    },
    {
      id: 4,
      name: "4 Grids Dried Fruit Tray...",
      price: "Rs.249",
      oldPrice: "Rs.399",
      discount: "37%",
      img: "https://eveen.pk/cdn/shop/files/1F9D5644-9108-4C1C-8B3E-A3786E51563C.jpg?v=1739377371",
    },
  ];

  const productsRight = [
    {
      id: 5,
      name: "Wall Mounted Rack",
      price: "Rs.1,499",
      oldPrice: "Rs.2,199",
      discount: "32%",
      img: "https://eveen.pk/cdn/shop/files/RACK.jpg?v=1753647985",
    },
    {
      id: 6,
      name: "Multi-purpose Scissor",
      price: "Rs.299",
      oldPrice: "Rs.499",
      discount: "40%",
      img: "https://eveen.pk/cdn/shop/files/SCISSOR.jpg?v=1753647986",
    },
    {
      id: 7,
      name: "Spice Rack Organizer",
      price: "Rs.999",
      oldPrice: "Rs.1,599",
      discount: "38%",
      img: "https://eveen.pk/cdn/shop/files/FD7324E4-A007-450C-81D4-3B3A273E9D46.jpg?v=1739976611",
    },
    {
      id: 8,
      name: "LED Makeup Mirror",
      price: "Rs.1,799",
      oldPrice: "Rs.2,499",
      discount: "28%",
      img: "https://eveen.pk/cdn/shop/files/5D8F77D2-499D-4888-AC59-482CF82303A4.jpg?v=1744045955",
    },
  ];

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition p-3 relative group overflow-hidden">
      <div className="absolute top-2 left-2 bg-yellow-400 text-xs font-bold text-white rounded-full w-8 h-8 flex items-center justify-center z-10">
        {product.discount}
      </div>
      <img
        src={product.img}
        alt={product.name}
        className="mx-auto mb-2 h-32 object-contain cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`, { state: product })}
      />
      <h3
        className="text-xs font-medium text-gray-800 mb-1 truncate cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`, { state: product })}
      >
        {product.name}
      </h3>
      <p className="text-red-500 font-bold text-sm">{product.price}</p>
      <p className="text-gray-400 text-xs line-through">{product.oldPrice}</p>

      {/* Hover Buttons */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 flex justify-center gap-4 text-sm text-gray-600 font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
        <button
          onClick={() => navigate(`/product/${product.id}`, { state: product })}
          className="hover:text-black"
        >
          👁 View
        </button>
        <button className="hover:text-black">❤️ Wishlist</button>
      </div>
    </div>
  );

  return (
    <div>
      {/* Category Pills */}
      <div className="flex flex-wrap justify-center items-center gap-4 px-4 py-3 bg-gray-100 mt-4 rounded-lg">
        {categories.map((category, idx) => (
          <span
            key={idx}
            className="text-sm font-semibold text-gray-700 bg-white px-4 py-2 rounded-full shadow hover:shadow-md cursor-pointer hover:text-black transition"
          >
            {category}
          </span>
        ))}
      </div>

      {/* Latest Picks */}
      <section className="px-4 py-10">
        <h2 className="text-xl font-bold mb-6 text-gray-800">Latest Picks</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Left Products */}
          <div className="grid grid-cols-2 gap-4">
            {productsLeft.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Center Promo Image */}
          <div className="hidden lg:flex justify-center items-center h-full">
            <img
              src="https://eveen.pk/cdn/shop/files/520360DB-B166-40B8-BB24-066C374DF31B.jpg?v=1726914538&width=540"
              alt="Center Promo"
              className="max-h-[350px] object-cover rounded-lg"
            />
          </div>

          {/* Right Products */}
          <div className="grid grid-cols-2 gap-4">
            {productsRight.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Produuctlistingtwo;
