"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://formspree.io/f/xqednqyv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen flex items-center py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800 dark:from-gray-900 dark:to-gray-800 light:from-purple-50 light:to-white transition-colors duration-300">
      <div className="max-w-2xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>

        <form onSubmit={handleSubmit} className="backdrop-blur-xl bg-gray-800/40 dark:bg-gray-800/40 light:bg-white/90 p-8 rounded-2xl border border-purple-500/30 dark:border-purple-500/30 light:border-purple-300 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30">
          <div className="mb-6">
            <label className="block text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 font-semibold">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused("")}
              className={`w-full px-4 py-3 bg-gray-900/50 dark:bg-gray-900/50 light:bg-purple-50/50 border rounded-lg text-white dark:text-white light:text-gray-900 focus:outline-none transition-all ${
                focused === "name" ? "border-purple-500 shadow-lg shadow-purple-500/30 scale-105" : "border-gray-700 dark:border-gray-700 light:border-purple-200"
              }`}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 font-semibold">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused("")}
              className={`w-full px-4 py-3 bg-gray-900/50 dark:bg-gray-900/50 light:bg-purple-50/50 border rounded-lg text-white dark:text-white light:text-gray-900 focus:outline-none transition-all ${
                focused === "email" ? "border-cyan-500 shadow-lg shadow-cyan-500/30 scale-105" : "border-gray-700 dark:border-gray-700 light:border-purple-200"
              }`}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 dark:text-gray-300 light:text-gray-700 mb-2 font-semibold">Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused("")}
              rows={5}
              className={`w-full px-4 py-3 bg-gray-900/50 dark:bg-gray-900/50 light:bg-purple-50/50 border rounded-lg text-white dark:text-white light:text-gray-900 focus:outline-none transition-all resize-none ${
                focused === "message" ? "border-purple-500 shadow-lg shadow-purple-500/30 scale-105" : "border-gray-700 dark:border-gray-700 light:border-purple-200"
              }`}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/50 relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 inline-flex items-center justify-center gap-2">
              {isSubmitting ? (
                <>
                  Sending...
                  <span className="inline-block animate-spin">⟳</span>
                </>
              ) : submitted ? (
                <>
                  Message Sent! 
                  <span className="inline-block animate-bounce">✓</span>
                </>
              ) : (
                <>
                  Send Message
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-center animate-fade-in">
              {error}
            </div>
          )}

          {submitted && (
            <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-lg text-emerald-300 text-center animate-fade-in">
              Thank you! I'll get back to you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
