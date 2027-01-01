const houses = [
  { id: 1, title: "Boarding House near CBU", area: "Riverside, Kitwe", price: 1200, type: "Boarding House", beds: 2 },
  { id: 2, title: "1 Bedroom Apartment", area: "Nkana East, Kitwe", price: 3500, type: "Apartment", beds: 1 },
  { id: 3, title: "Bedsitter for Students", area: "Parklands, Kitwe", price: 900, type: "Bedsitter", beds: 1 },
  { id: 4, title: "3 Bedroom House for Rent", area: "Kabulonga, Lusaka", price: 12000, type: "House", beds: 3 },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-4">
      <header className="max-w-5xl mx-auto py-8">
        <h1 className="text-4xl font-bold">ZamCribs</h1>
        <p className="text-gray-600 mt-2">Boarding houses, apartments and houses for rent in Zambia</p>
        <input placeholder="Search area e.g. Riverside, Kitwe..." className="w-full mt-6 p-4 rounded-xl border" />
      </header>

      <section className="max-w-5xl mx-auto grid gap-4 md:grid-cols-2">
        {houses.map((house) => (
          <div key={house.id} className="bg-white p-5 rounded-2xl shadow">
            <p className="text-sm text-green-700 font-semibold">{house.type}</p>
            <h2 className="text-xl font-bold mt-1">{house.title}</h2>
            <p className="text-gray-600">{house.area} • {house.beds} bed</p>
            <p className="text-2xl font-bold mt-4">K{house.price.toLocaleString()}<span className="text-sm font-normal">/month</span></p>
            <a href="https://wa.me/260900000000" className="block text-center bg-green-600 text-white py-3 rounded-xl mt-4 font-semibold">
              Chat on WhatsApp
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}