import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { state: product } = useLocation();
  const navigate = useNavigate();

  // If product data is missing (direct URL access), go back t
  if (!product) {
    navigate("/");
    return null;
  }

  const [mainImage, setMainImage] = useState(product.img);
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = [
    {
      id: 9,
      name: "Mini Electric Grinder",
      price: "Rs.999",
      oldPrice: "Rs.1,399",
      discount: "29%",
      img: "https://eveen.pk/cdn/shop/files/GRINDER.jpg?v=1753647986",
    },
    {
      id: 10,
      name: "Kitchen Storage Box",
      price: "Rs.1,199",
      oldPrice: "Rs.1,699",
      discount: "30%",
      img: "https://eveen.pk/cdn/shop/files/STORAGE.jpg?v=1753647986",
    },
    {
      id: 11,
      name: "Electric Kettle",
      price: "Rs.2,499",
      oldPrice: "Rs.3,199",
      discount: "22%",
      img: "https://eveen.pk/cdn/shop/files/KETTLE.jpg?v=1753647986",
    },
  ];

  return (
    <div className="px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-4">
        <span className="cursor-pointer hover:text-black" onClick={() => navigate("/")}>
          Home
        </span>{" "}
        / <span className="cursor-pointer hover:text-black">Category</span> /{" "}
        <span className="text-gray-800 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <img
            src={mainImage}
            alt={product.name}
            className="w-full max-h-[450px] object-contain rounded-lg border"
          />
          <div className="flex gap-3 mt-4">
            {[product.img, product.img, product.img].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="thumbnail"
                className={`w-20 h-20 object-contain rounded-lg border cursor-pointer ${
                  mainImage === img ? "border-yellow-400" : ""
                }`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-3">
            ⭐⭐⭐⭐⭐ <span className="text-sm text-gray-500">(12 reviews)</span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <p className="text-red-500 text-2xl font-bold">{product.price}</p>
            <p className="text-gray-400 line-through">{product.oldPrice}</p>
            <span className="bg-yellow-400 text-white px-2 py-1 rounded-full text-xs font-bold">
              {product.discount}
            </span>
          </div>

          <p className="mb-4 text-sm text-green-600">✅ In Stock</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-medium">Quantity:</span>
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 text-lg"
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mb-6">
            <button className="bg-yellow-400 text-white px-6 py-3 rounded-lg hover:bg-yellow-500 transition">
              🛒 Add to Cart
            </button>
            <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition">
              ⚡ Buy Now
            </button>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-bold mb-2">Product Description</h2>
            <p className="text-sm text-gray-600">
              This is a high-quality product made with durable materials. Perfect for your
              home or kitchen. Designed to provide maximum efficiency and long-lasting use.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-10">
        <h2 className="text-lg font-bold mb-4">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {relatedProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <img
                src={p.img}
                alt={p.name}
                className="h-40 object-contain mx-auto mb-2 cursor-pointer"
                onClick={() => navigate(`/product/${p.id}`, { state: p })}
              />
              <h3 className="text-sm font-medium text-gray-800 truncate">{p.name}</h3>
              <p className="text-red-500 font-bold">{p.price}</p>
              <p className="text-gray-400 text-xs line-through">{p.oldPrice}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
