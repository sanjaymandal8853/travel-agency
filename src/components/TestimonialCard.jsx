import { Star } from "lucide-react";

function TestimonialCard({ testimonial }) {
  return (
    <article className="rounded-3xl bg-white p-7 shadow-lg shadow-slate-200/50">
      <div className="flex gap-1 text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={16} fill="currentColor" />
        ))}
      </div>

      <p className="mt-5 leading-7 text-slate-600">
        "{testimonial.review}"
      </p>

      <div className="mt-6 flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-12 w-12 rounded-full object-cover"
        />

        <div>
          <h4 className="font-bold text-slate-900">
            {testimonial.name}
          </h4>

          <p className="text-xs text-slate-400">
            {testimonial.destination}
          </p>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;