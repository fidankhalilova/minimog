"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Jared S.",
      title: "Love it so much",
      review:
        "Was I in Hawaii?! No. Did I feel like I was in Hawaii?! No, because it's snowing outside. But, would I wear this in Hawaii ❤️",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      product: {
        name: "Denim Jacket",
        image:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=250&fit=crop",
      },
    },
    {
      id: 2,
      name: "Alyssa A.",
      title: "Love it so much",
      review:
        "Always getting compliments from family, friends, and strangers. 🤗 🙌",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      product: {
        name: "Long Sleeve Shirt",
        image:
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&h=250&fit=crop",
      },
    },
    {
      id: 3,
      name: "Ben B.",
      title: "Love it so much",
      review:
        "Hands down one of the best shirts I've ever owned. Fits great, feels amazing, seems to stay cool and is somewhat water resistant.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      product: {
        name: "The Cocoa Shirt",
        image:
          "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=250&fit=crop",
      },
    },
    {
      id: 4,
      name: "Dean D.",
      title: "Love it so much",
      review:
        "Was I in Hawaii?! No. Did I feel like I was in Hawaii?! No, because it's snowing outside. But, would I wear this in Hawaii ❤️",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      product: {
        name: "Leather handbag",
        image:
          "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=200&h=250&fit=crop",
      },
    },
    {
      id: 5,
      name: "John D.",
      title: "Love it so much",
      review:
        "Always getting compliments from family, friends, and strangers. 🤗 🙌",
      image:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop",
      product: {
        name: "Relaxed-Fit Masculine",
        image:
          "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&h=250&fit=crop",
      },
    },
    {
      id: 6,
      name: "Dean J.",
      title: "Love it so much",
      review:
        "Hands down one of the best shirts I've ever owned. Fits great, feels amazing, seems to stay cool and is somewhat water resistant.",
      image:
        "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&h=150&fit=crop",
      product: {
        name: "Short sleeve T-shirt",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=250&fit=crop",
      },
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const visibleTestimonials = [
    testimonials[currentSlide],
    testimonials[(currentSlide + 1) % testimonials.length],
    testimonials[(currentSlide + 2) % testimonials.length],
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Happy Customers
        </h2>

        <div className="relative">
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-lg p-6 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {testimonial.title}
                </h3>
                <p className="text-gray-600 mb-4">{testimonial.review}</p>

                <div className="flex items-center gap-3 pt-4 border-t">
                  <img
                    src={testimonial.product.image}
                    alt={testimonial.product.name}
                    className="w-16 h-20 rounded object-cover"
                  />
                  <p className="text-sm font-medium">
                    {testimonial.product.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-100 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-100 transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition ${
                index === currentSlide ? "bg-black w-8" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
