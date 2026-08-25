import {
  Plane,
  Car,
  ShieldCheck,
  FileCheck,
  Hotel,
  UserRound,
} from "lucide-react";

const icons = {
  "Airport Transfers": Plane,
  "Car Rental": Car,
  "Travel Insurance": ShieldCheck,
  "Visa Assistance": FileCheck,
  "Hotel Booking": Hotel,
  "Tour Guides": UserRound,
};

function ServiceCard({ title, description }) {
  const Icon = icons[title] || Plane;

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-5 inline-flex rounded-2xl bg-sky-50 p-4 text-sky-500">
        <Icon size={27} />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default ServiceCard;