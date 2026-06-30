"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "apartments",
    timeline: "3-6 months",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    { id: "kitchens", label: "Kitchens" },
    { id: "bathrooms", label: "Bathrooms" },
    { id: "apartments", label: "Apartments" },
    { id: "bedrooms", label: "Bedrooms" },
  ];

  const timelines = [
    { id: "immediate", label: "Immediate" },
    { id: "3-6 months", label: "3 to 6 Months" },
    { id: "flexible", label: "Flexible Timeline" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectCategory = (cat: string) => {
    setFormData((prev) => ({ ...prev, category: cat }));
  };

  const handleSelectTimeline = (time: string) => {
    setFormData((prev) => ({ ...prev, timeline: time }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please complete all required fields before sending.");
      return;
    }

    setIsSubmitting(true);

    // Simulate database post or API endpoint
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-24 max-w-6xl mx-auto w-full px-6 mt-8 md:mt-12">
      
      {/* Back to Home Link */}
      <Link
        href="/"
        className="group text-xs uppercase tracking-widest text-espresso/60 hover:text-espresso flex items-center gap-2 self-start transition-colors duration-300"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
        Back to Home
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Contact details / Studio Information */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-8 lg:pr-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-rose font-bold">Collaborations</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-espresso leading-tight">
              Begin your <br />space transition
            </h1>
          </div>

          <p className="text-base text-charcoal/80 font-light leading-relaxed">
            Whether you have a fully formed floor plan or simply a quiet vision, we welcome the opportunity to discuss your project.
          </p>

          <div className="flex flex-col gap-6 text-sm mt-4 border-l border-rose/10 pl-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-espresso/40">Studio Address</span>
              <span className="text-espresso font-medium">Bredgade 34, 1260 København K</span>
              <span className="text-charcoal/70">By appointment only</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-espresso/40">General Enquiries</span>
              <a href="mailto:studio@evelynsterling.com" className="text-espresso font-medium hover:text-sage transition-colors">
                studio@evelynsterling.com
              </a>
              <span className="text-charcoal/70">+45 88 92 12 04</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-espresso/40">Response Window</span>
              <span className="text-charcoal/80">We review all incoming architectural briefs within 3 business days to arrange an initial video introduction.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Earthy Interactive Form Container */}
        <div className="col-span-1 lg:col-span-7 bg-cream/35 border border-rose/10 p-8 md:p-12 rounded-3xl shadow-diffused relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-8"
              >
                {/* Error Banner */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-terracotta/10 text-espresso text-xs rounded-xl border border-terracotta/20 font-medium"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-espresso/60 font-semibold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Charlotte Sterling"
                    className="w-full bg-alabaster/70 border border-rose/10 px-5 py-4 rounded-xl text-espresso placeholder-espresso/30 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage/20 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-espresso/60 font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E.g., charlotte@example.com"
                    className="w-full bg-alabaster/70 border border-rose/10 px-5 py-4 rounded-xl text-espresso placeholder-espresso/30 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage/20 transition-all duration-300"
                  />
                </div>

                {/* Project Scale Category (Chips) */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-widest text-espresso/60 font-semibold">
                    Spatial Scale Category
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {categories.map((cat) => {
                      const isActive = formData.category === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleSelectCategory(cat.id)}
                          className={`px-5 py-2.5 text-xs uppercase tracking-widest rounded-xl transition-all duration-500 border ${
                            isActive
                              ? "bg-espresso text-alabaster border-espresso shadow-sm"
                              : "bg-alabaster/50 text-espresso/70 border-rose/5 hover:bg-alabaster hover:text-espresso"
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Choice (Chips) */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-widest text-espresso/60 font-semibold">
                    Planned Start Date
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {timelines.map((time) => {
                      const isActive = formData.timeline === time.id;
                      return (
                        <button
                          key={time.id}
                          type="button"
                          onClick={() => handleSelectTimeline(time.id)}
                          className={`px-5 py-2.5 text-xs uppercase tracking-widest rounded-xl transition-all duration-500 border ${
                            isActive
                              ? "bg-espresso text-alabaster border-espresso shadow-sm"
                              : "bg-alabaster/50 text-espresso/70 border-rose/5 hover:bg-alabaster hover:text-espresso"
                          }`}
                        >
                          {time.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-espresso/60 font-semibold">
                    Project Scope & Intent *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe the atmosphere, location, size, and what aspects of slow design appeal to you."
                    className="w-full bg-alabaster/70 border border-rose/10 px-5 py-4 rounded-xl text-espresso placeholder-espresso/30 text-sm focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage/20 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 bg-espresso text-alabaster font-semibold text-xs uppercase tracking-widest rounded-xl hover:bg-sage hover:shadow-diffused transition-all duration-500 flex items-center justify-center gap-2 disabled:bg-espresso/50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    "Sending Brief..."
                  ) : (
                    <>
                      Transmit Inquiry Brief
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center text-center py-12 px-4 gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center text-sage">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-light text-espresso">
                  Brief Transmitted
                </h3>
                <p className="text-sm text-charcoal/70 font-light max-w-sm leading-relaxed">
                  Thank you, {formData.name}. Evelyn Sterling Studio has securely received your project details. We will review your timeline ({formData.timeline}) and get back to you within 3 business days.
                </p>
                <div className="w-16 h-px bg-rose/20 my-2" />
                <Link
                  href="/"
                  className="px-6 py-3 bg-espresso text-alabaster text-xs uppercase tracking-widest rounded-full hover:bg-sage transition-all duration-500 flex items-center gap-2"
                >
                  Return to Home
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>

      </div>

    </div>
  );
}
