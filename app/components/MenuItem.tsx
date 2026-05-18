"use client";

import LazyImage from "../utilities/CommonUtilities";

interface MenuItemProps {
  name: string;
  price: string;
  description: string;
  image: string;
}

export default function MenuItem({
  name,
  price,
  description,
  image,
}: MenuItemProps) {
  return (
    <div className="rounded-3xl bg-white shadow-xl overflow-hidden group hover:-translate-y-1 transition-transform">
      <div className="relative h-72 overflow-hidden">
        <LazyImage className="h-full w-full object-cover" imageName={image} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
          <span className="text-yellow-500 font-semibold">{price}</span>
        </div>
        <p className="text-gray-600 leading-7">{description}</p>
        <button className="w-full rounded-full bg-emerald-700 text-white py-3 font-semibold hover:bg-emerald-800 transition">
          Order Delivery
        </button>
      </div>
    </div>
  );
}
