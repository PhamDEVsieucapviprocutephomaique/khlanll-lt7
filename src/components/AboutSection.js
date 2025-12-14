import React from "react";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Vision
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
              Challenging Stereotypes
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            SEAGRA is not just a real estate project. It's Southeast Asia's most
            pioneering and comprehensive ecosystem for seniors, built on solid
            scientific research
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all">
              <h3 className="text-2xl font-bold text-teal-400 mb-3">
                Our Mission
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Integrate breakthrough research, cutting-edge technology, and
                humanistic care models to create a new standard for an active,
                healthy, and happy aging society
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all">
              <h3 className="text-2xl font-bold text-teal-400 mb-3">
                Our Advantage
              </h3>
              <p className="text-slate-300 leading-relaxed">
                World-class quality at Vietnam pricing - services at only 40-50%
                of costs in USA, Japan, or Singapore, creating strong
                international appeal
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20 hover:border-teal-500/50 transition-all">
              <h3 className="text-2xl font-bold text-teal-400 mb-3">
                Core Values
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Humanity & Respect, Scientific Excellence, Innovation Spirit,
                Sustainable Collaboration, and Comprehensive Responsibility
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 p-8 backdrop-blur-sm border border-teal-500/30">
              <div className="h-full flex flex-col justify-center space-y-6">
                <div className="text-6xl font-bold text-teal-400">6-in-1</div>
                <div className="text-xl text-slate-200 font-semibold mb-4">
                  Integrated Ecosystem
                </div>
                <div className="space-y-3 text-slate-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Research & Development</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Application & Transfer</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Training & Education</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Specialized Healthcare</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Care & Life Support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    <span>Premium Resort Living</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
