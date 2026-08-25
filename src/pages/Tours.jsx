import SectionTitle from "../components/SectionTitle";
import TourCard from "../components/TourCard";

const tours = [
  {
    title: "Magical Paris Escape",
    destination: "Paris, France",
    duration: "5 Days / 4 Nights",
    price: "$799",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Dubai Luxury Experience",
    destination: "Dubai, UAE",
    duration: "6 Days / 5 Nights",
    price: "$999",
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Bali Island Adventure",
    destination: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    price: "$899",
    tag: "Adventure",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Maldives Paradise",
    destination: "Maldives",
    duration: "5 Days / 4 Nights",
    price: "$1,199",
    tag: "Romantic",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Swiss Alps Journey",
    destination: "Switzerland",
    duration: "8 Days / 7 Nights",
    price: "$1,499",
    tag: "Premium",
    image:
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Thailand Explorer",
    destination: "Thailand",
    duration: "6 Days / 5 Nights",
    price: "$649",
    tag: "Adventure",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
  },
];

function Tours() {
  return (
    <div>
      <section className="bg-slate-950 px-5 py-24 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
          Travel packages
        </p>

        <h1 className="mt-4 text-5xl font-black">
          Find Your Perfect Tour
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Carefully designed travel packages for every type of traveler.
        </p>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Featured packages"
            title="Travel More. Worry Less."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Tours;