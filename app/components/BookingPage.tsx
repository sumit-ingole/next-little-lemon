"use client";

import BookingForm from "./BookingForm";
import { useState } from "react";
import inputData from "../data/inputData";

interface FormState {
  [key: string]: string;
}

export default function BookingPage() {
  const [formState, setFormState] = useState<FormState>(
    inputData.page1.reduce((acc: FormState, input) => {
      const dropdownInput = input as any;
      acc[input.name] =
        input.type === "dropdown" && dropdownInput.options
          ? dropdownInput.options[0]
          : "";
      return acc;
    }, {}),
  );

  return (
    <div className="bg-gradient-to-b from-slate-50 via-emerald-50 to-slate-100 py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-yellow-500 uppercase tracking-[0.35em] text-sm mb-3">
            Reservations
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Book your table at Little Lemon
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto leading-7">
            Enjoy a fresh Mediterranean dining experience built for comfort,
            flavor, and unforgettable moments.
          </p>
        </div>

        <div className="rounded-[2rem] bg-white shadow-2xl p-8">
          <BookingForm formState={formState} setFormState={setFormState} />
        </div>
      </div>
    </div>
  );
}
