"use client";

import React, { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    // Handle newsletter subscription
    console.log("Subscribe email:", email);
    setEmail("");
  };

  return (
    <section className="bg-black text-white py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let's get in touch
        </h2>
        <p className="text-gray-300 mb-8">
          Sign up for our newsletter and receive 10% off your first order
        </p>

        <div className="max-w-md mx-auto">
          <div className="flex gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-white rounded-none outline-none focus:ring-0 focus:ring-white border border-white"
            />
            <button
              onClick={handleSubmit}
              className="bg-white text-black px-8 py-3 font-medium hover:bg-gray-100 transition"
            >
              Subscribe now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
