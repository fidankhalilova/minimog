"use client";

import React from "react";
import Link from "next/link";

export default function CategoriesSection() {
  const categories = [
    {
      name: "Glasses",
      items: 6,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop",
      link: "/collections/sunglasses",
    },
    {
      name: "Knit Wears",
      items: 19,
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop",
      link: "/collections/knit-wears",
    },
    {
      name: "Summer Bags",
      items: 32,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop",
      link: "/collections/women-bags",
    },
    {
      name: "Sneakers",
      items: 6,
      image:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=500&fit=crop",
      link: "/collections/sneakers",
    },
    {
      name: "Accessories",
      items: 8,
      image:
        "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400&h=500&fit=crop",
      link: "/collections/accessories-bags",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16 md:py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Shop by Categories
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.link}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-lg mb-4 aspect-3/4">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
            <h3 className="font-semibold text-base md:text-lg">
              {category.name}
            </h3>
            <p className="text-gray-500 text-sm">{category.items} items</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
