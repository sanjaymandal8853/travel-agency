import { MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50">
      <div className="h-56 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
            <Star size={15} fill="currentColor" />
            {hotel.rating}
          </span>

          <span className="text-xs text-slate-400">
            {hotel.type}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900">
          {hotel.name}
        </h3>

        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={15} />
          {hotel.location}
        </p>

        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">
          <div>
            <span className="text-xl font-black text-slate-900">
              {hotel.price}
            </span>
            <span className="text-sm text-slate-400">
              /night
            </span>
          </div>

          <Link
            to="/contact"
            className="rounded-full border border-sky-500 px-4 py-2 text-sm font-bold text-sky-500 hover:bg-sky-500 hover:text-white"
          >
            View Hotel
          </Link>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;