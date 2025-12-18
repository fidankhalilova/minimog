"use client";

import React, { useState } from "react";

export default function CollectionTabsSection() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 0,
      number: "01.",
      title: "Sweaters & Cardigans",
      description:
        "This snuggly soft Cloud Relaxed Cardigan serves a relaxed fit, with saddle shoulders—where the armhole seams curve towards the neckline so that the sleeve seamlessly hugs your shoulder",
      images: [
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
      ],
    },
    {
      id: 1,
      number: "02.",
      title: "The Bomber Jackets",
      description:
        "This snuggly soft Cloud Relaxed Cardigan serves a relaxed fit, with saddle shoulders—where the armhole seams curve towards the neckline so that the sleeve seamlessly hugs your shoulder",
      images: [
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop",
      ],
    },
    {
      id: 2,
      number: "03.",
      title: "Corduroy Shirts",
      description:
        "This snuggly soft Cloud Relaxed Cardigan serves a relaxed fit, with saddle shoulders—where the armhole seams curve towards the neckline so that the sleeve seamlessly hugs your shoulder",
      images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
        "https://images.unsplash.com/photo-1598032895397-86362b15cd77?w=600&h=800&fit=crop",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
            Hot This Week
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Beautifully functional consciously crafted
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Images */}
          <div className="grid grid-cols-3 gap-4">
            {tabs[activeTab].images.map((image, index) => (
              <div
                key={index}
                className="aspect-3/4 overflow-hidden rounded-lg"
                style={{
                  gridColumn: index === 0 ? "span 2" : "span 1",
                  gridRow: index === 0 ? "span 2" : "span 1",
                }}
              >
                <img
                  src={image}
                  alt={`${tabs[activeTab].title} ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>

          {/* Right Side - Tabs */}
          <div className="space-y-6">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`border-l-2 pl-6 cursor-pointer transition ${
                  activeTab === tab.id ? "border-black" : "border-gray-300"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-lg font-bold transition ${
                      activeTab === tab.id ? "text-black" : "text-gray-400"
                    }`}
                  >
                    {tab.number}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-bold mb-2 transition ${
                        activeTab === tab.id ? "text-black" : "text-gray-400"
                      }`}
                    >
                      {tab.title}
                    </h3>
                    {activeTab === tab.id && (
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {tab.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
