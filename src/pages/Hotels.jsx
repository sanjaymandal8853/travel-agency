import SectionTitle from "../components/SectionTitle";
import HotelCard from "../components/HotelCard";

const hotels = [
  {
    name: "Ocean Pearl Resort",
    location: "Maldives",
    rating: "4.9",
    type: "Luxury Resort",
    price: "$220",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Skyline Dubai Hotel",
    location: "Dubai, UAE",
    rating: "4.8",
    type: "5 Star Hotel",
    price: "$180",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Bali Garden Resort",
    location: "Bali, Indonesia",
    rating: "4.7",
    type: "Beach Resort",
    price: "$145",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Paris Grand Hotel",
    location: "Paris, France",
    rating: "4.8",
    type: "Luxury Hotel",
    price: "$210",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
  },
];

function Hotels() {
  return (
    <div>
      <section className="bg-slate-950 px-5 py-24 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
          Hotels & stays
        </p>

        <h1 className="mt-4 text-5xl font-black">
          Stay Somewhere Amazing
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Find beautiful hotels and resorts for your next trip.
        </p>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Recommended stays"
            title="Comfort Meets Adventure"
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.name} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hotels;