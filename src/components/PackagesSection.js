import React from "react";
import { Check, ArrowRight } from "lucide-react";

const PackagesSection = () => {
  const packages = [
    {
      title: "Surgery & Recovery",
      subtitle: "Return to Active Living",
      price: "$7,900 - $22,000",
      description: "Comprehensive surgical care with world-class specialists",
      features: [
        "No waiting list - surgery within 2-4 weeks",
        "Top surgeons from leading hospitals",
        "VIP hospital accommodation",
        "Personalized rehabilitation program",
        "Luxury resort recovery stay",
        "Medical nutrition & 24/7 care",
        "Bilingual care coordinator",
        "Save up to 80% vs USA costs",
      ],
      highlighted: false,
    },
    {
      title: "Pain Management & Wellness",
      subtitle: "Goodbye Pain, Hello Energy",
      price: "$900 - $1,800",
      description: "Holistic approach to chronic pain relief",
      features: [
        "Comprehensive specialist assessment",
        "High-tech & natural therapy fusion",
        "Shockwave, laser & acupuncture",
        "Shiatsu massage & hot spring therapy",
        "2-4 week personalized program",
        "Green resort healing environment",
        "Anti-inflammatory meal plans",
        "Sleep quality improvement",
      ],
      highlighted: true,
    },
    {
      title: "Active Retirement Living",
      subtitle: "Your Second Home, New Beginning",
      price: "$2,500 - $3,500/month",
      description: "Long-term luxury living in vibrant community",
      features: [
        "Smart-designed safe apartments/villas",
        "Proactive healthcare with on-site clinic",
        "Regular doctor visits & health monitoring",
        "Clubs & activities (yoga, swimming, arts)",
        "International community connection",
        "Vietnamese culture exploration tours",
        "Predictable costs, sustainable solution",
        "Long-term visa support",
      ],
      highlighted: false,
    },
    {
      title: "Premium Health Check 'Ningen Dock'",
      subtitle: "Prevention Over Treatment",
      price: "$900 - $1,800",
      description: "Japanese-standard comprehensive health screening",
      features: [
        "Japanese hospital protocols & standards",
        "MRI 3.0 Tesla, 128-slice CT scan",
        "Japanese-speaking physicians",
        "Detailed reports in Japanese",
        "3-5 day spa-like medical environment",
        "Can share with family doctor in Japan",
        "Stress-free comprehensive examination",
        "Follow-up care recommendations",
      ],
      highlighted: false,
    },
  ];

  return (
    <section
      id="packages"
      className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Packages
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
              Tailored Solutions for Your Golden Years
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            World-class care at a fraction of the cost. Choose the package that
            fits your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-3xl backdrop-blur-sm border transition-all duration-500 hover:scale-105 ${
                pkg.highlighted
                  ? "bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-teal-500/50 shadow-2xl shadow-teal-500/20"
                  : "bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-teal-500/20 hover:border-teal-500/50"
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                  <span className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-3xl font-bold text-slate-200 mb-2">
                  {pkg.title}
                </h3>
                <p className="text-teal-400 font-semibold mb-4">
                  {pkg.subtitle}
                </p>
                <div className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                  {pkg.price}
                </div>
                <p className="text-slate-400">{pkg.description}</p>
              </div>

              <div className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="mt-1 p-1 bg-teal-500/20 rounded-full">
                      <Check className="text-teal-400" size={16} />
                    </div>
                    <span className="text-slate-300 text-sm leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all group">
                Learn More
                <ArrowRight
                  className="inline ml-2 group-hover:translate-x-2 transition-transform"
                  size={20}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-6">
            Can't find what you're looking for?
          </p>
          <button className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border-2 border-teal-500/30 text-teal-400 rounded-full text-lg font-semibold hover:bg-slate-800/80 transition-all">
            Request Custom Package
          </button>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
