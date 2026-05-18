"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuActive, setMenuActive] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <img src="/Logo.svg" alt="brand logo" className="h-12 w-auto" />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { href: "/menu", label: "Menu" },
            { href: "/reservations", label: "Reservations" },
            { href: "/order-online", label: "Order" },
            { href: "/login", label: "Login" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-gray-700 hover:text-yellow-500 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuActive(!menuActive)}
          className="md:hidden"
        >
          <img src="/hamburger_menu.svg" alt="menu" className="h-6 w-6" />
        </button>

        {/* Mobile Navigation */}
        {menuActive && (
          <div className="fixed inset-0 bg-white z-50 md:hidden flex flex-col pt-20">
            <button
              onClick={() => setMenuActive(false)}
              className="absolute top-4 right-4"
            >
              <img src="/close_icon.svg" alt="close" className="h-6 w-6" />
            </button>
            <nav className="flex flex-col gap-6 p-6">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/menu", label: "Menu" },
                { href: "/reservations", label: "Reservations" },
                { href: "/order-online", label: "Order" },
                { href: "/login", label: "Login" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-lg font-medium text-gray-700 hover:text-yellow-500"
                  onClick={() => setMenuActive(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
