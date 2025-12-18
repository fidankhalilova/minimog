"use client";

import React from "react";

export default function ScrollingTextSection() {
  const items = [
    {
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop",
      text: "New Season Essential",
    },
    {
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop",
      text: "Purposefully Designed",
    },
    {
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop",
      text: "New Season Essential",
    },
  ];

  return (
    <section className="py-16 md:py-20 overflow-hidden">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
          Hot This Week
        </p>
      </div>

      {/* Horizontal Scrolling Container */}
      <div className="relative">
        <div className="flex gap-8 animate-scroll">
          {[...items, ...items].map((item, index) => (
            <div key={index} className="shrink-0 w-100 md:w-133.25">
              <div className="relative h-75 md:h-100 overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.text}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <h3 className="text-white text-2xl md:text-3xl font-bold text-center px-4">
                    {item.text}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
