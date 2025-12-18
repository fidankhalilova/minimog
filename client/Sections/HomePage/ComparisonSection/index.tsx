"use client";

import React, { useState } from "react";

export default function ComparisonSection() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div
          className="relative h-125 md:h-175 overflow-hidden rounded-lg cursor-ew-resize"
          onMouseMove={handleMouseMove}
        >
          {/* Before Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1500&h=1000&fit=crop&sat=-100"
              alt="Before"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-8 left-8 bg-white px-4 py-2 rounded font-semibold">
              Before
            </div>
          </div>

          {/* After Image with Clip */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1500&h=1000&fit=crop"
              alt="After"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-8 right-8 bg-black text-white px-4 py-2 rounded font-semibold">
              After
            </div>
          </div>

          {/* Slider Handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="flex gap-1">
                <div className="w-0.5 h-4 bg-gray-800"></div>
                <div className="w-0.5 h-4 bg-gray-800"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">
            Mix & Match
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Layer up with pieces designed
          </h2>
          <p className="text-gray-600 mb-8">
            Here is your chance to upgrade your wardrobe
          </p>
          <Link
            href="/collections/women-all"
            className="inline-block border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition"
          >
            Shop Mix & Match
          </Link>
        </div>
      </div>
    </section>
  );
}

// Note: You'll need to import Link at the top
import Link from "next/link";
