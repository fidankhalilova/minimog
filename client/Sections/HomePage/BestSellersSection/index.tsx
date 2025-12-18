"use client";

import React, { useState } from "react";
import { Heart, Eye } from "lucide-react";
import Link from "next/link";

export default function BestSellersSection() {
  const [activeTab, setActiveTab] = useState("best-sellers");

  const bestSellers = [
    {
      id: 1,
      name: "Strappy crop top",
      price: 6.0,
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["White", "Black", "Sand"],
    },
    {
      id: 2,
      name: "Flat sandals with ankle strap",
      price: 19.9,
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Black", "Silver", "Sand"],
    },
    {
      id: 3,
      name: "Printed tank top",
      price: 9.9,
      salePrice: 14.0,
      image:
        "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=600&h=800&fit=crop",
      badge: "New",
      colors: ["White", "Black"],
    },
    {
      id: 4,
      name: "Cotton cargo Bermuda shorts",
      price: 20.0,
      image:
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop",
      badge: "New",
      colors: ["Black", "White", "Grey"],
    },
    {
      id: 5,
      name: "Rustic strappy crop top with",
      price: 15.9,
      image:
        "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Beige"],
    },
    {
      id: 6,
      name: "Mini dress with ruffled straps",
      price: 14.9,
      salePrice: 19.9,
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Floral", "White", "Black"],
    },
    {
      id: 7,
      name: "Contrast trainers with mesh",
      price: 29.9,
      image:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Sand"],
    },
    {
      id: 8,
      name: "Linen blend waistcoat",
      price: 13.9,
      image:
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Brown", "White"],
    },
    {
      id: 9,
      name: "Denim bag with fringing",
      price: 23.0,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Blue"],
    },
    {
      id: 10,
      name: "Striped knit bandeau crop top",
      price: 9.99,
      salePrice: 12.99,
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Dark Blue", "Cream"],
    },
  ];

  const newArrivals = [
    {
      id: 11,
      name: "Oversize Bomber Jacket",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Black"],
    },
    {
      id: 12,
      name: "Long Sleeve Shirt",
      price: 54.0,
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Cream"],
    },
    {
      id: 13,
      name: "Cotton Trench Coat",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Toasted Coconut", "Pelican", "Black"],
    },
    {
      id: 14,
      name: "Round Neck Sweater",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Brown"],
    },
    {
      id: 15,
      name: "Relaxed-Fit Masculine",
      price: 69.0,
      image:
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Brown"],
    },
    {
      id: 16,
      name: "Long Soft Coat",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Grey", "Coca"],
    },
    {
      id: 17,
      name: "Cotton Cargo",
      price: 99.0,
      image:
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Sand"],
    },
    {
      id: 18,
      name: "Short Fitted",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Grey"],
    },
    {
      id: 19,
      name: "Wide-leg Tailored",
      price: 79.0,
      image:
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Grey"],
    },
    {
      id: 20,
      name: "Biker Ankle Boots",
      price: 140.0,
      image:
        "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=800&fit=crop",
      badge: "Sold Out",
      colors: ["Black"],
    },
  ];

  const products = activeTab === "best-sellers" ? bestSellers : newArrivals;
  const linkUrl =
    activeTab === "best-sellers"
      ? "/collections/best-sellers-fashion-2024"
      : "/collections/new-arrivals-fashion-2024";

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">
            You are in
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-8 mb-8">
            <button
              onClick={() => setActiveTab("best-sellers")}
              className={`text-2xl md:text-3xl font-bold pb-2 transition ${
                activeTab === "best-sellers"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400"
              }`}
            >
              best sellers
            </button>
            <button
              onClick={() => setActiveTab("new-arrivals")}
              className={`text-2xl md:text-3xl font-bold pb-2 transition ${
                activeTab === "new-arrivals"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400"
              }`}
            >
              new arrivals
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-3/4 bg-gray-100">
                {/* Badge */}
                {product.badge && (
                  <div
                    className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-medium ${
                      product.badge === "New"
                        ? "bg-green-500 text-white"
                        : "bg-gray-800 text-white"
                    }`}
                  >
                    {product.badge}
                  </div>
                )}

                {/* Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button className="bg-white p-3 rounded-full hover:bg-gray-100 transition">
                      <Eye size={18} />
                    </button>
                    <button className="bg-white p-3 rounded-full hover:bg-gray-100 transition">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>

                {/* Select Options Button */}
                <button className="absolute bottom-0 left-0 right-0 bg-white text-black py-3 font-medium opacity-0 group-hover:opacity-100 transition text-sm">
                  Select options
                </button>
              </div>

              {/* Product Info */}
              <div>
                <h3 className="font-medium mb-2 text-sm md:text-base line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Color Options */}
                {product.colors && (
                  <div className="flex gap-1">
                    {product.colors.slice(0, 3).map((color, index) => (
                      <div
                        key={index}
                        className="w-5 h-5 rounded-full border border-gray-300"
                        style={{
                          backgroundColor: color.toLowerCase().includes("white")
                            ? "#fff"
                            : color.toLowerCase().includes("black")
                            ? "#000"
                            : color.toLowerCase().includes("grey") ||
                              color.toLowerCase().includes("gray")
                            ? "#9ca3af"
                            : color.toLowerCase().includes("blue")
                            ? "#3b82f6"
                            : color.toLowerCase().includes("brown")
                            ? "#92400e"
                            : color.toLowerCase().includes("sand")
                            ? "#d4a574"
                            : color.toLowerCase().includes("beige")
                            ? "#f5f5dc"
                            : color.toLowerCase().includes("cream")
                            ? "#fffdd0"
                            : color.toLowerCase().includes("silver")
                            ? "#c0c0c0"
                            : "#e5e7eb",
                        }}
                        title={color}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Shop All Button */}
        <div className="text-center">
          <Link
            href={linkUrl}
            className="inline-block border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition"
          >
            Shop All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
