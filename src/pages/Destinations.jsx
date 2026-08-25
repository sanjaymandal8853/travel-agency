import SectionTitle from "../components/SectionTitle";
import DestinationCard from "../components/DestinationCard";

const destinations = [
  ["Paris", "France", "$799"],
  ["Dubai", "UAE", "$699"],
  ["Bali", "Indonesia", "$599"],
  ["Maldives", "Maldives", "$899"],
  ["Switzerland", "Switzerland", "$999"],
  ["London", "United Kingdom", "$849"],
  ["Thailand", "Thailand", "$549"],
  ["New York", "USA", "$899"],
];

const images = [
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86",
  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
  "https://images.unsplash.com/photo-1528181304800-259b08848526",
  "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee",
];

function Destinations() {
  return (
    <div>
      <section className="bg-slate-950 px-5 py-24 text-center text-white lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
          Explore the world
        </p>
        <h1 className="mt-4 text-5xl font-black">
          Popular Destinations
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Discover beautiful destinations and plan your next unforgettable
          adventure.
        </p>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Destinations"
            title="Where Will You Go Next?"
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map(([name, country, price], index) => (
              <DestinationCard
                key={name}
                destination={{
                  name,
                  country,
                  price,
                  description: `Discover the best attractions, activities, culture, food, and experiences in ${name}.`,
                  image: `${images[index]}?auto=format&fit=crop&w=1000&q=80`,
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Destinations;