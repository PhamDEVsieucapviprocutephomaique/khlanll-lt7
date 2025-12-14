import React from "react";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Robert Johnson",
      age: 68,
      country: "USA",
      image: "🇺🇸",
      rating: 5,
      text: "After my knee replacement at SEAGRA, I'm back to hiking and enjoying life. The care was exceptional, and the cost was a fraction of what I would have paid in the States. The recovery resort felt like a five-star vacation!",
      procedure: "Knee Replacement Surgery",
    },
    {
      name: "Tanaka Hiroshi",
      age: 72,
      country: "Japan",
      image: "🇯🇵",
      rating: 5,
      text: "The Ningen Dock health screening was exactly like in Japan, but without the long wait times. The Japanese-speaking staff made me feel at home. I now come every year for my check-up and extend my stay to enjoy the resort.",
      procedure: "Annual Health Screening",
    },
    {
      name: "Margaret Williams",
      age: 70,
      country: "Australia",
      image: "🇦🇺",
      rating: 5,
      text: "Moving to SEAGRA for my retirement was the best decision. The community is vibrant, the facilities are world-class, and I've made friends from all over the world. I feel 20 years younger!",
      procedure: "Active Retirement Living",
    },
    {
      name: "Hans Mueller",
      age: 65,
      country: "Germany",
      image: "🇩🇪",
      rating: 5,
      text: "My chronic back pain disappeared after the integrated therapy program. The combination of Western medicine and traditional treatments worked wonders. The therapists were professional and caring.",
      procedure: "Pain Management Program",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Vitality Stories
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
              Real People, Real Transformations
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Hear from our international community living their best lives at
            SEAGRA
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-200">
                      {testimonial.name}
                    </h4>
                    <p className="text-teal-400 text-sm">
                      Age {testimonial.age} • {testimonial.country}
                    </p>
                  </div>
                </div>
                <Quote className="text-teal-500/30" size={32} />
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-teal-400 fill-current"
                    size={20}
                  />
                ))}
              </div>

              <p className="text-slate-300 leading-relaxed mb-4 italic">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-teal-500/20">
                <span className="text-sm text-slate-400">
                  <span className="text-teal-400 font-semibold">
                    Treatment:
                  </span>{" "}
                  {testimonial.procedure}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/30">
          <h3 className="text-2xl font-bold text-slate-200 mb-4">
            Share Your Vitality Story
          </h3>
          <p className="text-slate-300 mb-6">
            Join our community and inspire others with your transformation
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all">
            Submit Your Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
