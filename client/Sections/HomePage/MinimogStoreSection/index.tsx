"use client";

import React from "react";
import Link from "next/link";

export default function MinimogStoreSection() {
  const collections = [
    {
      name: "Top",
      count: 11,
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop",
      link: "/collections/shirts",
    },
    {
      name: "Shirts",
      count: 11,
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
      link: "/collections/shirts",
    },
    {
      name: "Sunglasses",
      count: 6,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop",
      link: "/collections/women-sunglasses",
    },
    {
      name: "Shorts",
      count: 8,
      image:
        "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
      link: "/collections/shorts",
    },
    {
      name: "Leather Bags",
      count: 8,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop",
      link: "/collections/accessories-bags",
    },
    {
      name: "Sandals",
      count: 4,
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop",
      link: "/collections/sandals",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">
            Minimog Store
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Living out every single day and be brave to show off your own true
            colors
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Our new cozy collection is made with environmentally friendly
            materials and
          </p>
          <Link
            href="/collections/women-all"
            className="inline-block border-2 border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition"
          >
            Shop Collection
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              href={collection.link}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg mb-3 aspect-3/4">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="font-semibold text-base">
                {collection.name}{" "}
                <span className="font-normal text-gray-500">
                  {collection.count}
                </span>
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
