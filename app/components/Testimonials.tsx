"use client";

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-emerald-700 to-slate-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-yellow-300 uppercase tracking-[0.3em] mb-4">
          Testimonials
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          What our guests are saying
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              quote: "The food and atmosphere are unforgettable.",
              author: "- Mia",
            },
            {
              quote: "Best dining experience in Chicago!",
              author: "- Tyler",
            },
            {
              quote: "The lemon dessert was a highlight.",
              author: "- Priya",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white/10 p-8 backdrop-blur-xl border border-white/10 shadow-xl"
            >
              <p className="text-lg leading-relaxed mb-6">“{item.quote}”</p>
              <p className="font-semibold">{item.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
