"use client";

export default function Footer() {
  return (
    <footer className="bg-slate-50 px-6 py-12">
      <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-8 list-none p-0 md:gap-12">
        <li className="flex-1 min-w-[200px] text-center">
          <img
            src="/images/restaurantfood.jpg"
            width={110}
            height={220}
            alt="brand logo"
            className="mx-auto h-auto max-w-full"
          />
        </li>
        <li className="flex-1 min-w-[200px] text-center">
          <ul className="list-none p-0">
            <strong className="mb-3 block text-slate-900">
              Doormat Navigation
            </strong>
            <li className="mb-2 text-slate-700">Home</li>
            <li className="mb-2 text-slate-700">About</li>
            <li className="mb-2 text-slate-700">Menu</li>
            <li className="mb-2 text-slate-700">Reservations</li>
            <li className="mb-2 text-slate-700">Order Online</li>
            <li className="mb-2 text-slate-700">Login</li>
          </ul>
        </li>
        <li className="flex-1 min-w-[200px] text-center">
          <ul className="list-none p-0">
            <strong className="mb-3 block text-slate-900">Contact</strong>
            <li className="mb-2 text-slate-700">Address</li>
            <li className="mb-2 text-slate-700">Phone No</li>
            <li className="mb-2 text-slate-700">Email</li>
          </ul>
        </li>
        <li className="flex-1 min-w-[200px] text-center">
          <ul className="list-none p-0">
            <strong className="mb-3 block text-slate-900">
              Social Media Links
            </strong>
            <li className="mb-2 text-slate-700">Facebook</li>
            <li className="mb-2 text-slate-700">Twitter</li>
            <li className="mb-2 text-slate-700">Instagram</li>
          </ul>
        </li>
      </ul>
    </footer>
  );
}
