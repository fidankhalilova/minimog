"use client";

import React from "react";
import Link from "next/link";

export default function FeaturedCollection() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Image */}
          <div className="relative h-100 md:h-125 lg:h-150 overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop"
              alt="Collection preview"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="relative h-100 md:h-125 lg:h-150 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center p-8">
            <div className="text-center max-w-md">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                The ReLeather Beige Tennis Shoe
              </h2>
              <p className="text-gray-600 mb-8">
                Our new cozy collection is made with environmentally friendly
                materials and
              </p>
              <Link
                href="/collections/women-shoes"
                className="inline-block border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition"
              >
                Shop New Collection
              </Link>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gray-200 rounded-full -translate-y-32 translate-x-32 opacity-50" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gray-200 rounded-full translate-y-24 -translate-x-24 opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
