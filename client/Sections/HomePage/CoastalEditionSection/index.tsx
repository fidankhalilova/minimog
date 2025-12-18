"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function CoastalEditionSection() {
  const [activeProduct, setActiveProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Short sleeve white",
      price: 69.0,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
      position: { top: "45%", left: "35%" },
    },
    {
      id: 2,
      name: "Faded Effect Jean",
      price: 87.0,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
      position: { top: "65%", left: "60%" },
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The Coastal Edition
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Our new cozy collection is made with environmentally friendly
              materials and
            </p>
            <Link
              href="/collections/women-all"
              className="inline-block border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition"
            >
              Shop Now
            </Link>
          </div>

          {/* Right - Lookbook Image with Hotspots */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative h-125 md:h-175 overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop"
                alt="Coastal Edition Lookbook"
                className="w-full h-full object-cover"
              />

              {/* Product Hotspots */}
              {products.map((product) => (
                <div
                  key={product.id}
                  className="absolute"
                  style={{
                    top: product.position.top,
                    left: product.position.left,
                  }}
                >
                  <button
                    onClick={() =>
                      setActiveProduct(
                        activeProduct === product.id ? null : product.id
                      )
                    }
                    className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
                  >
                    <Plus
                      size={24}
                      className={`transition ${
                        activeProduct === product.id ? "rotate-45" : ""
                      }`}
                    />

                    {/* Product Card Popup */}
                    {activeProduct === product.id && (
                      <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-64 bg-white rounded-lg shadow-2xl p-4 z-10">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg mb-3"
                        />
                        <h4 className="font-semibold mb-2">{product.name}</h4>
                        <p className="text-lg font-bold">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
