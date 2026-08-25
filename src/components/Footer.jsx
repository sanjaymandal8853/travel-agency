import { Link } from "react-router-dom";
import {
  Plane,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-sky-500 p-2">
                <Plane size={21} />
              </div>

              <span className="text-xl font-black">
                Travel<span className="text-sky-400">Vista</span>
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Making travel simple, beautiful, and unforgettable.
              Discover new places and create memories that last forever.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-sky-500"
              >
                f
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-sky-500"
              >
                in
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-sky-500"
              >
                X
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <Link
                to="/"
                className="transition hover:text-sky-400"
              >
                Home
              </Link>

              <Link
                to="/destinations"
                className="transition hover:text-sky-400"
              >
                Destinations
              </Link>

              <Link
                to="/tours"
                className="transition hover:text-sky-400"
              >
                Tour Packages
              </Link>

              <Link
                to="/hotels"
                className="transition hover:text-sky-400"
              >
                Hotels
              </Link>

              <Link
                to="/flights"
                className="transition hover:text-sky-400"
              >
                Flights
              </Link>

              <Link
                to="/contact"
                className="transition hover:text-sky-400"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold">
              Travel Services
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <span>Airport Transfers</span>
              <span>Car Rental</span>
              <span>Travel Insurance</span>
              <span>Visa Assistance</span>
              <span>Hotel Booking</span>
              <span>Custom Tours</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-sm text-slate-400">

              <p className="flex gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-sky-400"
                />

                <span>
                  New Delhi, India
                </span>
              </p>

              <p className="flex gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-sky-400"
                />

                <span>
                  +91 98765 43210
                </span>
              </p>

              <p className="flex gap-3">
                <Mail
                  size={18}
                  className="shrink-0 text-sky-400"
                />

                <span>
                  hello@travelvista.com
                </span>
              </p>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/10 pt-7 text-center text-sm text-slate-500">
          © 2026 TravelVista. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;