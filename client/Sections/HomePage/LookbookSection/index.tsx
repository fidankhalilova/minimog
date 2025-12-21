"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function LookbookSection() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null); // Fix: Change type to number | null

  const lookbooks = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop",
      title: "Beautifully Functional. Purposefully Designed.",
      products: [
        {
          id: 1,
          name: "Flared Trousers",
          price: 76.0,
          image:
            "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=100&h=100&fit=crop",
          position: { top: "60%", left: "30%" },
        },
        {
          id: 2,
          name: "Short sleeve T-shirt",
          price: 69.0,
          image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
          position: { top: "40%", left: "60%" },
        },
      ],
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=800&h=1000&fit=crop",
      title: "Beautifully Functional. Purposefully Designed.",
      products: [
        {
          id: 3,
          name: "Bardot Sweater",
          price: 105.0,
          image:
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&h=100&fit=crop",
          position: { top: "35%", left: "40%" },
        },
        {
          id: 4,
          name: "Flared Grey",
          price: 76.0,
          image:
            "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=100&h=100&fit=crop",
          position: { top: "65%", left: "50%" },
        },
      ],
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop",
      title: "The t-shirt is designed with a crewneck collar.",
      products: [
        {
          id: 5,
          name: "The Cotton Tan",
          price: 58.0,
          image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
          position: { top: "45%", left: "55%" },
        },
        {
          id: 6,
          name: "Faded Effect Jean",
          price: 87.0,
          image:
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
          position: { top: "70%", left: "35%" },
        },
      ],
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Check out mix & match
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lookbooks.map((lookbook) => (
            <div key={lookbook.id} className="relative group">
              {/* Lookbook Image */}
              <div className="relative h-125 md:h-150 overflow-hidden rounded-lg">
                <img
                  src={lookbook.image}
                  alt="Lookbook"
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition" />

                {/* Shop This Look Button */}
                <button className="absolute top-4 right-4 bg-white text-black px-4 py-2 text-sm font-medium rounded opacity-0 group-hover:opacity-100 transition">
                  Shop this look
                </button>

                {/* Product Hotspots */}
                {lookbook.products.map((product) => (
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
                        setActiveHotspot(
                          activeHotspot === product.id ? null : product.id
                        )
                      }
                      className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition group/hotspot"
                    >
                      <Plus
                        size={20}
                        className={`transition ${
                          activeHotspot === product.id ? "rotate-45" : ""
                        }`}
                      />

                      {/* Product Card Popup */}
                      {activeHotspot === product.id && (
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-white rounded-lg shadow-xl p-3 z-10">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-32 object-cover rounded mb-2"
                          />
                          <h4 className="font-medium text-sm mb-1">
                            {product.name}
                          </h4>
                          <p className="font-semibold">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {/* Lookbook Description */}
              <div className="mt-4 text-center">
                <p className="text-gray-600">{lookbook.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
