"use client";

import { useState } from "react";
import inputData from "../data/inputData";

interface FormState {
  [key: string]: string;
}

interface BookingFormProps {
  formState: FormState;
  setFormState: (state: FormState | ((prev: FormState) => FormState)) => void;
}

export default function BookingForm({
  formState,
  setFormState,
}: BookingFormProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const handleInputChange = (name: string, value: string) => {
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (currentPage === 1) {
      if (Object.values(formState).every((val) => val !== "")) {
        setCurrentPage(2);
      }
    } else if (currentPage === 2) {
      setCurrentPage(3);
    }
  };

  const renderInputs = (inputs: typeof inputData.page1) => {
    return inputs.map((input, index) => {
      if (input.type === "dropdown") {
        const dropdownInput = input as any;
        return (
          <div key={index} className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              {input.label}
            </label>
            <select
              name={input.name}
              onChange={(e) => handleInputChange(input.name, e.target.value)}
              required={input.required}
              className="w-full rounded-3xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              {dropdownInput.options?.map((option: string, idx: number) => (
                <option key={idx} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );
      }

      if (input.type === "radio") {
        const radioInput = input as any;
        return (
          <div key={index} className="space-y-2">
            <p className="text-sm font-semibold text-slate-700">
              {input.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {radioInput.options?.map((option: string, idx: number) => (
                <label
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 cursor-pointer transition hover:border-emerald-400"
                >
                  <input
                    type="radio"
                    name={input.name}
                    value={option}
                    onChange={(e) =>
                      handleInputChange(input.name, e.target.value)
                    }
                    className="h-4 w-4 text-emerald-600"
                    required={input.required}
                  />
                  <span className="text-slate-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      }

      return (
        <div key={index} className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">
            {input.label}
          </label>
          <input
            type={input.type}
            name={input.name}
            value={formState[input.name] || ""}
            onChange={(e) => handleInputChange(input.name, e.target.value)}
            required={input.required}
            className="w-full rounded-3xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
        </div>
      );
    });
  };

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
      {currentPage === 1 && (
        <div className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <img
              src="/images/restaurant-ambience.jpg"
              alt="Restaurant ambience"
              className="w-full h-72 rounded-[2rem] object-cover shadow-lg"
            />
            <img
              src="/images/restaurant-chef.jpg"
              alt="Restaurant chef"
              className="w-full h-72 rounded-[2rem] object-cover shadow-lg"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {renderInputs(inputData.page1)}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-emerald-700 text-white py-4 text-lg font-semibold shadow-xl hover:bg-emerald-800 transition"
          >
            Next
          </button>
        </div>
      )}

      {currentPage === 2 && (
        <div className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            {renderInputs(inputData.page2)}
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-yellow-400 text-slate-900 py-4 text-lg font-semibold shadow-xl hover:bg-yellow-500 transition"
          >
            Complete Reservation
          </button>
        </div>
      )}

      {currentPage === 3 && (
        <div className="rounded-[2rem] bg-emerald-700 px-8 py-12 text-center text-white shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">Booking Confirmed!</h3>
          <p className="text-lg leading-8">
            Thank you for booking with Little Lemon. We look forward to serving
            you soon.
          </p>
        </div>
      )}
    </form>
  );
}
