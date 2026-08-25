import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-slate-950 px-5 py-24 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-400">
          Contact us
        </p>

        <h1 className="mt-4 text-5xl font-black">
          Let's Plan Your Trip
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Have a question or ready to start planning? Send us a message.
        </p>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-5">

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black text-slate-900">
              Get in Touch
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Our travel specialists are ready to help you create your
              perfect journey.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex gap-4">
                <div className="rounded-xl bg-sky-50 p-3 text-sky-500">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-sm text-slate-500">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="rounded-xl bg-sky-50 p-3 text-sky-500">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-sm text-slate-500">
                    hello@travelvista.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="rounded-xl bg-sky-50 p-3 text-sky-500">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="font-bold">Office</p>
                  <p className="text-sm text-slate-500">
                    New Delhi, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-100 bg-white p-7 shadow-xl shadow-slate-200/50 lg:col-span-3 md:p-10">

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  required
                  placeholder="Your name"
                  className="rounded-xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                />

                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="rounded-xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
                />
              </div>

              <input
                placeholder="Travel destination"
                className="w-full rounded-xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
              />

              <textarea
                required
                rows="6"
                placeholder="Tell us about your trip..."
                className="w-full resize-none rounded-xl border border-slate-200 px-5 py-4 outline-none focus:border-sky-500"
              />

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-sky-500 px-7 py-4 font-bold text-white hover:bg-sky-600"
              >
                Send Message
                <Send size={18} />
              </button>

              {submitted && (
                <p className="rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                  Thank you! Your message has been submitted.
                </p>
              )}

            </form>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem]">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=New+Delhi+India&output=embed"
            className="h-[400px] w-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

export default Contact;