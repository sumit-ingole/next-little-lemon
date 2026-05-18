export default function OrderOnlinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Order Online
          </h1>
          <p className="text-lg text-gray-600">Coming Soon</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "🍔", title: "Fast Delivery", desc: "Quick and fresh" },
            {
              icon: "📱",
              title: "Easy Ordering",
              desc: "Order from your phone",
            },
            { icon: "🎯", title: "Track Orders", desc: "Real-time updates" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow text-center"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-yellow-400 rounded-lg p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Reserve Your Table Instead
          </h2>
          <a
            href="/reservations"
            className="inline-block bg-gray-900 hover:bg-gray-800 text-yellow-400 font-bold py-3 px-8 rounded-full transition-colors"
          >
            Make a Reservation
          </a>
        </div>
      </div>
    </div>
  );
}
