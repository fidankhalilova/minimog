"use client";

import React, { useState, useEffect } from "react";
import { Heart, Eye } from "lucide-react";
import Link from "next/link";

interface ProductItem {
  id: string;
  name: string;
  price: number;
  imgURL: string;
  colors: string[];
  tag: string;
  hoverURL?: string;
  size?: string[];
}

interface BestSellersSectionProps {
  products: ProductItem[];
}

export default function BestSellersSection({
  products,
}: BestSellersSectionProps) {
  const [activeTab, setActiveTab] = useState<"hot" | "new">("hot");
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [hoverImageErrors, setHoverImageErrors] = useState<
    Record<string, boolean>
  >({});

  // Filter products based on tag
  const hotProducts =
    products?.filter((product) => product.tag?.toLowerCase() === "hot") || [];
  const newProducts =
    products?.filter((product) => product.tag?.toLowerCase() === "new") || [];

  // Use filtered products based on active tab
  const displayProducts = activeTab === "hot" ? hotProducts : newProducts;

  const linkUrl =
    activeTab === "hot"
      ? "/collections/best-sellers-fashion-2024"
      : "/collections/new-arrivals-fashion-2024";

  // Function to determine badge based on tag
  const getBadge = (tag: string) => {
    const tagLower = tag?.toLowerCase();
    if (tagLower === "new") return "New";
    if (tagLower === "hot") return "Hot";
    return null;
  };

  // Handle image errors
  const handleImageError = (productId: string, isHover = false) => {
    if (isHover) {
      setHoverImageErrors((prev) => ({ ...prev, [productId]: true }));
    } else {
      setImageErrors((prev) => ({ ...prev, [productId]: true }));
    }
  };

  // Get fallback image URL
  const getFallbackImage = (index: number) => {
    const fallbackImages = [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=600&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop&auto=format",
    ];
    return fallbackImages[index % fallbackImages.length];
  };

  // If no products, show a message
  if (!products || products.length === 0) {
    return (
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            Best Sellers & New Arrivals
          </h2>
          <p className="text-gray-500">No products available at the moment</p>
          <p className="text-sm text-gray-400 mt-2">
            Check console for debugging info
          </p>
        </div>
      </section>
    );
  }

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
              onClick={() => setActiveTab("hot")}
              className={`text-2xl md:text-3xl font-bold pb-2 transition ${
                activeTab === "hot"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400"
              }`}
            >
              Best Sellers
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {displayProducts.map((product, index) => {
            const badge = getBadge(product.tag);
            const isHovered = hoveredProductId === product.id;
            const hasImageError = imageErrors[product.id];
            const hasHoverImageError = hoverImageErrors[product.id];

            // Determine which image to show
            const mainImageSrc = hasImageError
              ? getFallbackImage(index)
              : product.imgURL || getFallbackImage(index);

            const hoverImageSrc =
              hasHoverImageError || !product.hoverURL
                ? mainImageSrc // Fall back to main image if hover fails
                : product.hoverURL;

            return (
              <div
                key={product.id}
                className="group relative"
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
              >
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-3/4 bg-gray-100">
                  {/* Badge */}
                  {badge && (
                    <div
                      className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-medium ${
                        badge === "New"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {badge}
                    </div>
                  )}

                  {/* Product Images - Main and Hover */}
                  <div className="relative w-full h-full">
                    {/* Main Image - Always visible unless hover image is showing */}
                    <img
                      src={mainImageSrc}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-opacity duration-500 ${
                        isHovered && hoverImageSrc !== mainImageSrc
                          ? "opacity-0"
                          : "opacity-100"
                      }`}
                      onError={() => handleImageError(product.id)}
                      loading="lazy"
                      decoding="async"
                    />

                    {/* Hover Image - Only show if different from main image */}
                    {hoverImageSrc !== mainImageSrc && (
                      <img
                        src={hoverImageSrc}
                        alt={`${product.name} - alternative view`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                        onError={() => handleImageError(product.id, true)}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>

                  {/* Hover Actions - Fixed with better visibility */}
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      isHovered ? "bg-opacity-20" : "bg-opacity-0"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 flex items-end justify-center pb-4 transition-all duration-300 z-2 ${
                        isHovered ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <div className="flex gap-2">
                        <button
                          className="bg-white p-3 rounded-full hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log("Quick view:", product.id);
                          }}
                        >
                          <Eye size={18} className="text-gray-800" />
                        </button>
                        <button
                          className="bg-white p-3 rounded-full hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log("Add to wishlist:", product.id);
                          }}
                        >
                          <Heart size={18} className="text-gray-800" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-2">
                  <h3 className="font-medium mb-1 text-sm md:text-base line-clamp-2 min-h-10">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Color Options */}
                  {product.colors && product.colors.length > 0 && (
                    <div className="flex gap-1">
                      {product.colors.slice(0, 3).map((color, index) => (
                        <div
                          key={index}
                          className="w-5 h-5 rounded-full border border-gray-300"
                          style={{
                            backgroundColor: getColorValue(color),
                          }}
                          title={color}
                        />
                      ))}
                      {product.colors.length > 3 && (
                        <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-xs text-gray-600">
                          +{product.colors.length - 3}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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

// Helper function to convert color names to hex values
function getColorValue(color: string): string {
  const colorMap: Record<string, string> = {
    white: "#ffffff",
    black: "#000000",
    gray: "#9ca3af",
    grey: "#9ca3af",
    blue: "#3b82f6",
    brown: "#92400e",
    sand: "#d4a574",
    beige: "#f5f5dc",
    cream: "#fffdd0",
    silver: "#c0c0c0",
    red: "#ef4444",
    green: "#10b981",
    yellow: "#fbbf24",
    pink: "#ec4899",
    purple: "#8b5cf6",
    orange: "#f97316",
    navy: "#1e3a8a",
  };

  const lowerColor = color.toLowerCase();
  return colorMap[lowerColor] || "#e5e7eb";
}
