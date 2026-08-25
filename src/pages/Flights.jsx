import { useState } from "react";
import {
  Plane,
  MapPin,
  CalendarDays,
  Users,
  Search,
} from "lucide-react";

function Flights() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-slate-950 px-5 py-24 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
          Flight booking
        </p>

        <h1 className="mt-4 text-5xl font-black">
          Find Your Next Flight
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Search your journey and start planning your next adventure.
        </p>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-white p-6 shadow-2xl shadow-slate-200 md:p-10">

          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl bg-sky-50 p-3 text-sky-500">
              <Plane />
            </div>

            <div>
              <h2 className="text-2xl font-black">
                Search Flights
              </h2>

              <p className="text-sm text-slate-500">
                Enter your travel details below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-bold">
                From
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <MapPin className="text-sky-500" size={19} />
                <input
                  required
                  placeholder="Departure city"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                To
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <MapPin className="text-sky-500" size={19} />
                <input
                  required
                  placeholder="Destination city"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Departure
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <CalendarDays className="text-sky-500" size={19} />
                <input
                  required
                  type="date"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Return
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <CalendarDays className="text-sky-500" size={19} />
                <input
                  required
                  type="date"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Travelers
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                <Users className="text-sky-500" size={19} />
                <input
                  required
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-4 font-bold text-white hover:bg-sky-600"
              >
                <Search size={19} />
                Search Flights
              </button>
            </div>
          </form>

          {submitted && (
            <div className="mt-7 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
              Flight search submitted successfully. Connect this form to
              your flight API/backend for real flight results.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Flights;