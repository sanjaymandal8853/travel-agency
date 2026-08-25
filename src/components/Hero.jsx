import { Link } from "react-router-dom";
import {
  MapPin,
  Search,
  CalendarDays,
  Users,
  ArrowRight,
} from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="min-h-[680px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85)",
        }}
      >
        <div className="absolute inset-0 bg-slate-950/45" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-3xl text-white">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              <MapPin size={17} />
              Explore the world with us
            </div>

            <h1 className="text-5xl font-black leading-tight md:text-6xl lg:text-7xl">
              Discover the World,
              <span className="block text-sky-300">
                Your Way.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 md:text-xl">
              Create unforgettable memories with carefully designed trips,
              beautiful destinations, premium stays, and experiences made
              especially for you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-7 py-4 font-bold text-white transition hover:bg-sky-600"
              >
                Explore Tours
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/destinations"
                className="rounded-full border border-white/60 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white hover:text-slate-900"
              >
                View Destinations
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-24 max-w-6xl px-5 pb-10">
        <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-2xl md:grid-cols-2 lg:grid-cols-5">

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 lg:col-span-1">
            <MapPin className="text-sky-500" size={20} />

            <div>
              <p className="text-xs text-slate-400">Destination</p>
              <input
                type="text"
                placeholder="Where to?"
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
            <CalendarDays className="text-sky-500" size={20} />

            <div>
              <p className="text-xs text-slate-400">Check in</p>
              <input
                type="date"
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
            <CalendarDays className="text-sky-500" size={20} />

            <div>
              <p className="text-xs text-slate-400">Check out</p>
              <input
                type="date"
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
            <Users className="text-sky-500" size={20} />

            <div>
              <p className="text-xs text-slate-400">Travelers</p>
              <input
                type="number"
                min="1"
                placeholder="2"
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-2xl bg-sky-500 p-4 font-bold text-white transition hover:bg-sky-600">
            <Search size={20} />
            Search
          </button>

        </div>
      </div>
    </section>
  );
}

export default Hero;