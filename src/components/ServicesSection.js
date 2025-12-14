import React from "react";
import { Stethoscope, Brain, Home, BookOpen } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <Stethoscope size={48} />,
      title: "Where Science Meets Strength",
      subtitle: "Healthcare & Rehabilitation",
      description:
        "Comprehensive surgical care, pain management, and functional recovery with top specialists and cutting-edge technology",
      features: [
        "Expert Surgical Care",
        "Pain Management",
        "Physical Therapy",
        "24/7 Medical Support",
      ],
    },
    {
      icon: <Brain size={48} />,
      title: "Pioneering Research",
      subtitle: "R&D Excellence",
      description:
        "Leading geriatric research center focusing on traditional medicine applications, nutrition, and innovative care models",
      features: [
        "Clinical Research",
        "AI & IoT Integration",
        "Drug Development",
        "Policy Advisory",
      ],
    },
    {
      icon: <Home size={48} />,
      title: "Your Community for Vibrant Life",
      subtitle: "Active Retirement Living",
      description:
        "Luxury accommodations in a green, safe environment with comprehensive amenities and vibrant community activities",
      features: [
        "Premium Residences",
        "Social Activities",
        "Wellness Programs",
        "International Community",
      ],
    },
    {
      icon: <BookOpen size={48} />,
      title: "Sharing the Science of Vitality",
      subtitle: "Training & Transfer",
      description:
        "Center of Excellence for training caregivers to international standards, with partnerships in Japan, Germany, and USA",
      features: [
        "International Certification",
        "Career Development",
        "Knowledge Transfer",
        "Global Placement",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4 block">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
              Comprehensive Care Ecosystem
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-2xl text-teal-400 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-200 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-teal-400 font-semibold">
                    {service.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full"></div>
                    <span className="text-sm text-slate-400">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
