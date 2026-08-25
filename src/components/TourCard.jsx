import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function TourCard({ tour }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50">
      <div className="relative h-60 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-sky-600">
          {tour.tag}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <MapPin size={16} />
          {tour.destination}
        </div>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          {tour.title}
        </h3>

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={16} className="text-sky-500" />
          {tour.duration}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
          <div>
            <p className="text-xs text-slate-400">Starting from</p>
            <p className="text-xl font-black text-slate-900">
              {tour.price}
            </p>
          </div>

          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-sm font-bold text-white hover:bg-sky-600"
          >
            Book Now
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default TourCard;