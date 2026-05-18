"use client";

import { useState } from "react";

export default function About() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-yellow-500 font-semibold uppercase tracking-[0.24em] mb-4">
            About Us
          </p>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Little Lemon
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Escape to Little Lemon, where the vibrant flavors of the
            Mediterranean seashore come to life. Savor fresh, sun-kissed
            ingredients in every dish, from zesty seafood to aromatic herbs.
            Join us for a warm and inviting dining experience.
          </p>
        </div>

        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
          {isLoading && (
            <div className="h-[26rem] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
          )}
          <img
            src="/images/Mario-and-Adrian.jpg"
            alt="Restaurant ambience"
            className={`w-full transition-all duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </div>
    </section>
  );
}
