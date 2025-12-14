import React from "react";
import { Users, Award, Globe, Heart } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: <Users size={40} />,
      number: "5ha",
      label: "Premium Location",
      sublabel: "Hoa Lac High-Tech Park",
    },
    {
      icon: <Award size={40} />,
      number: "$100M",
      label: "Total Investment",
      sublabel: "State-of-the-art Facilities",
    },
    {
      icon: <Globe size={40} />,
      number: "6-in-1",
      label: "Integrated Ecosystem",
      sublabel: "R&D to Luxury Living",
    },
    {
      icon: <Heart size={40} />,
      number: "300+",
      label: "Years of Expertise",
      sublabel: "16 Leading Specialists",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group text-center p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="inline-flex p-4 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-full text-teal-400 mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-xl font-semibold text-slate-200 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-slate-400">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
