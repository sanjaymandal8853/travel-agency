import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-slate-200/60">
      <div className="relative h-72 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        <div className="absolute bottom-5 left-5 text-white">
          <div className="flex items-center gap-1 text-sm">
            <MapPin size={15} />
            {destination.country}
          </div>

          <h3 className="mt-1 text-2xl font-bold">
            {destination.name}
          </h3>
        </div>

        <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-slate-800">
          From {destination.price}
        </div>
      </div>

      <div className="p-5">
        <p className="mb-5 text-sm leading-6 text-slate-500">
          {destination.description}
        </p>

        <Link
          to="/contact"
          className="flex items-center justify-between font-bold text-sky-500"
        >
          Explore destination
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </article>
  );
}

export default DestinationCard;