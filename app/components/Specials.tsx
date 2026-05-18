"use client";

import MenuItem from "./MenuItem";
import SPECIALS from "../data/mock-specials";

export default function SpecialSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-yellow-500 font-semibold">Our Favorites</p>
            <h2 className="text-4xl font-bold text-gray-900">All Day Menu</h2>
          </div>
          <div className="flex gap-3">
            <button className="rounded-full border border-gray-300 px-4 py-2 bg-white shadow-sm hover:bg-gray-100 transition">
              &lt;
            </button>
            <button className="rounded-full border border-gray-300 px-4 py-2 bg-white shadow-sm hover:bg-gray-100 transition">
              &gt;
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALS.map((special) => (
            <MenuItem
              key={special.id}
              name={special.itemName}
              price={special.price}
              description={special.description}
              image={special.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
