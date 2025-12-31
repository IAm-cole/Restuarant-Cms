import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-800 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-lg text-stone-600">
            Hear from our delighted customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star
                    key={index}
                    className="w-5 h-5 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <p className="text-stone-600 leading-relaxed mb-6 italic">
                "{review.testimonial}"
              </p>
              <div className="border-t border-stone-200 pt-4">
                <p className="font-semibold text-stone-800">{review.name}</p>
                <p className="text-sm text-stone-500 mt-1">
                  {new Date(review.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
