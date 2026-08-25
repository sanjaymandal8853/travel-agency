import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import DestinationCard from "../components/DestinationCard";
import TourCard from "../components/TourCard";
import HotelCard from "../components/HotelCard";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";

const destinations = [
  {
    name: "Paris",
    country: "France",
    price: "$799",
    description: "Experience romance, culture, fashion, and iconic landmarks.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Dubai",
    country: "UAE",
    price: "$699",
    description: "Luxury shopping, desert adventures, beaches, and skyscrapers.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Bali",
    country: "Indonesia",
    price: "$599",
    description: "Tropical beaches, temples, nature, and unforgettable sunsets.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Maldives",
    country: "Maldives",
    price: "$899",
    description: "Crystal-clear water, private villas, and tropical relaxation.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
  },
];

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
];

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
];

const services = [
  {
    title: "Airport Transfers",
    description: "Comfortable and reliable transportation from the airport to your hotel.",
  },
  {
    title: "Car Rental",
    description: "Choose from flexible car rental options for your journey.",
  },
  {
    title: "Travel Insurance",
    description: "Travel with confidence with flexible travel insurance options.",
  },
  {
    title: "Visa Assistance",
    description: "Get professional assistance with your travel visa process.",
  },
  {
    title: "Hotel Booking",
    description: "Find comfortable stays at destinations around the world.",
  },
  {
    title: "Tour Guides",
    description: "Discover destinations with experienced local tour guides.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    destination: "Bali, Indonesia",
    review:
      "TravelVista made our Bali trip incredibly easy. Everything was organized perfectly.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Rahul Verma",
    destination: "Dubai, UAE",
    review:
      "The hotel, airport transfer, and tours were excellent. I would definitely book again.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Ananya Singh",
    destination: "Paris, France",
    review:
      "A wonderful experience from start to finish. The team was very helpful and professional.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
];

function Home() {
  return (
    <>
      <Hero />

      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Popular destinations"
            title="Explore Places You'll Love"
            description="Discover handpicked destinations for your next unforgettable journey."
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.name}
                destination={destination}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Featured tours"
            title="Travel Packages Made For You"
            description="Choose from our carefully planned tours and start your next adventure."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 font-bold text-sky-500"
            >
              View all tours
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Hotels & stays"
            title="Stay Somewhere Amazing"
            description="Relax in carefully selected hotels and resorts during your journey."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.name} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Our services"
            title="Everything You Need For Your Journey"
            description="From flights and hotels to transportation and visa assistance."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
              Why TravelVista?
            </p>

            <h2 className="mt-4 text-4xl font-black text-slate-900">
              We make your travel dreams easier.
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Our goal is to remove the stress from travel planning and help
              you focus on enjoying the journey.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Personalized travel planning",
                "Handpicked hotels and experiences",
                "Professional travel support",
                "Competitive travel packages",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-sky-500" size={20} />
                  <span className="font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
            alt="Travel adventure"
            className="h-[450px] w-full rounded-[2rem] object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Traveler reviews"
            title="What Our Travelers Say"
            description="Real experiences from people who explored the world with us."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div
          className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=80)",
          }}
        >
          <div className="bg-sky-950/70 px-7 py-20 text-center text-white md:px-20">
            <h2 className="text-4xl font-black">
              Ready to Start Your Adventure?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-200">
              Tell us where you want to go and we'll help you create the
              perfect trip.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-4 font-bold text-sky-600 transition hover:bg-sky-500 hover:text-white"
            >
              Plan My Trip
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;