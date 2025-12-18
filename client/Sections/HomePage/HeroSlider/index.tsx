"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Venice Haute Couture",
      subtitle: "New Arrivals",
      description: "The ReCotton Tee",
      image:
        "https://fashion.minimog.co/cdn/shop/files/slideshow-2.webp?v=1708484484&width=3200",
    },
    {
      title: "Responsible Denim Lab",
      subtitle: "New Arrivals",
      description: "The ReCotton Tee",
      image:
        "https://fashion.minimog.co/cdn/shop/files/slideshow-1.webp?v=1708484484&width=3200",
    },
    {
      title: "Ultimate Winter Warmer",
      subtitle: "New Arrivals",
      description: "The ReCotton Tee",
      image:
        "https://fashion.minimog.co/cdn/shop/files/slideshow-3.webp?v=1708484484&width=3200",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-125 md:h-150 lg:h-175 overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20" />
          <div className="relative h-full container mx-auto px-4 flex items-center">
            <div className="text-white max-w-xl">
              <p className="text-sm uppercase tracking-wider mb-4">
                {slide.subtitle}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {slide.title}
              </h1>
              <button className="bg-white text-black px-8 py-3 font-medium hover:bg-gray-100 transition">
                Shop Now
              </button>
              <div className="mt-6">
                <span className="text-sm">{slide.description} | </span>
                <button className="text-sm underline hover:no-underline">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-100 p-3 rounded-full transition items-center justify-center"
      >
        <ChevronDown size={24} className="rotate-90" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-100 p-3 rounded-full transition items-center justify-center"
      >
        <ChevronDown size={24} className="-rotate-90" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white bg-opacity-50 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
