import React from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <span className="inline-block px-6 py-2 bg-slate-800/50 backdrop-blur-sm border border-teal-500/30 rounded-full text-teal-400 text-sm font-semibold mb-6">
            The Future of Senior Living
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
          <span className="bg-gradient-to-r from-slate-100 via-teal-200 to-slate-100 bg-clip-text text-transparent">
            Age is Just a Number
          </span>
        </h1>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 animate-slide-up animation-delay-200">
          <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Vitality is Everything
          </span>
        </h2>

        <p className="text-lg md:text-xl lg:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-400">
          Southeast Asia's premier integrated ecosystem for vibrant senior
          living, where world-class healthcare meets luxury resort lifestyle
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-600">
          <button className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-teal-500/50 transform hover:scale-105 transition-all duration-300">
            Explore SEAGRA
            <ArrowRight
              className="inline ml-2 group-hover:translate-x-2 transition-transform"
              size={20}
            />
          </button>
          <button className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border-2 border-teal-500/30 text-teal-400 rounded-full text-lg font-semibold hover:bg-slate-800/80 transition-all duration-300">
            Watch Our Story
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-teal-400" size={40} />
      </div>
    </section>
  );
};

export default HeroSection;
