import React from "react";
import {
  Heart,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-teal-500/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center">
                <Heart className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
                SilverVitality
              </span>
            </div>
            <p className="text-slate-400 mb-4">
              Where Age is Just a Number, and Vitality is Everything.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg text-teal-400 hover:bg-slate-700 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg text-teal-400 hover:bg-slate-700 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg text-teal-400 hover:bg-slate-700 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg text-teal-400 hover:bg-slate-700 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800 rounded-lg text-teal-400 hover:bg-slate-700 transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-200 font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Healthcare & Rehabilitation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Research & Development
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Active Retirement Living
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Training & Education
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-semibold mb-4">Packages</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Surgery & Recovery
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Pain Management
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Health Screening
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Long-term Living
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  About SEAGRA
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Investors
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Press & Media
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-teal-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © 2024 SilverVitality / SEAGRA. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-slate-400 hover:text-teal-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-teal-400 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-teal-400 transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
