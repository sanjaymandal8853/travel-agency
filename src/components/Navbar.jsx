import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Plane,
  Phone,
} from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Destinations", path: "/destinations" },
  { name: "Tours", path: "/tours" },
  { name: "Hotels", path: "/hotels" },
  { name: "Flights", path: "/flights" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-sky-500 p-2 text-white">
            <Plane size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Travel<span className="text-sky-500">Vista</span>
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Travel Agency
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-sky-500"
                    : "text-slate-600 hover:text-sky-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Phone size={18} className="text-sky-500" />

          <div>
            <p className="text-xs text-slate-400">Call us</p>
            <p className="text-sm font-bold text-slate-800">
              +91 98765 43210
            </p>
          </div>

          <Link
            to="/contact"
            className="ml-3 rounded-full bg-sky-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
          >
            Plan My Trip
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-700 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="font-semibold text-slate-700 hover:text-sky-500"
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-sky-500 px-5 py-3 text-center font-bold text-white"
            >
              Plan My Trip
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;