import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "surgery",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert(
      "Thank you for your interest! Our team will contact you within 24 hours."
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      interest: "surgery",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-slate-200 to-teal-300 bg-clip-text text-transparent">
              Start Your Vitality Journey Today
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Experience the 7-day SEAGRA trial program and discover your new
            beginning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl">
                  <MapPin className="text-teal-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-200 mb-2">
                    Location
                  </h3>
                  <p className="text-slate-300">
                    5 hectares, Hoa Lac High-Tech Park
                  </p>
                  <p className="text-slate-300">Hanoi, Vietnam</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl">
                  <Phone className="text-teal-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-200 mb-2">
                    Phone
                  </h3>
                  <p className="text-slate-300">
                    International: +84 (24) XXXX XXXX
                  </p>
                  <p className="text-slate-300">
                    USA Toll-Free: 1-800-XXX-XXXX
                  </p>
                  <p className="text-slate-300">Japan: 0120-XXX-XXX</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-xl">
                  <Mail className="text-teal-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-200 mb-2">
                    Email
                  </h3>
                  <p className="text-slate-300">info@silvervitality.com</p>
                  <p className="text-slate-300">admissions@seagra.vn</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/30">
              <h3 className="text-xl font-bold text-slate-200 mb-3">
                Business Hours
              </h3>
              <div className="space-y-2 text-slate-300">
                <p>Monday - Friday: 8:00 AM - 8:00 PM (ICT)</p>
                <p>Saturday: 9:00 AM - 5:00 PM (ICT)</p>
                <p>Sunday: Appointments Only</p>
                <p className="text-teal-400 font-semibold mt-3">
                  24/7 Emergency Support Available
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-teal-500/20">
            <h3 className="text-2xl font-bold text-slate-200 mb-6">
              Request Personalized Consultation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-300 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-teal-500/30 text-slate-200 focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-teal-500/30 text-slate-200 focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-teal-500/30 text-slate-200 focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-2">
                  I'm Interested In *
                </label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-teal-500/30 text-slate-200 focus:border-teal-500 focus:outline-none transition-colors"
                >
                  <option value="surgery">Surgery & Recovery</option>
                  <option value="pain">Pain Management & Wellness</option>
                  <option value="living">Active Retirement Living</option>
                  <option value="health">Health Screening</option>
                  <option value="custom">Custom Package</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-teal-500/30 text-slate-200 focus:border-teal-500 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your needs..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all group"
              >
                Send Message
                <Send
                  className="inline ml-2 group-hover:translate-x-2 transition-transform"
                  size={20}
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
