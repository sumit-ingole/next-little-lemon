"use client";

import { useRouter } from "next/navigation";
import Specials from "./Specials";

export default function Hero() {
  const router = useRouter();

  return (
    <>
      <div className="bg-gradient-to-r from-emerald-700 to-emerald-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-4">
              Little Lemon
            </h1>
            <h2 className="text-2xl font-semibold mb-4">Chicago</h2>
            <p className="text-gray-100 text-lg mb-6 leading-relaxed">
              Little Lemon is a charming neighborhood bistro that serves simple
              food and classic cocktails in a lively but casual environment.
            </p>
            <button
              onClick={() => router.push("/reservations")}
              className="bg-yellow-400 hover:bg-yellow-500 text-emerald-900 font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105"
            >
              Reserve a Table
            </button>
          </div>
          <div className="flex justify-center">
            <img
              src="/images/restaurantfood.jpg"
              alt="Restaurant food"
              className="w-full max-w-sm rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>
      <Specials />
    </>
  );
}
