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
    <section id="contact" className="relative min-h-screen flex items-center py-20 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-widest">
          Get In Touch
        </h2>

        <form onSubmit={handleSubmit} className="backdrop-blur-xl bg-[#18181b]/90 p-8 rounded-2xl border border-zinc-700 hover:border-zinc-500 transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-700/20">
          <div className="mb-6">
            <label className="block text-zinc-300 mb-2 font-semibold tracking-wider text-sm">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused("")}
              style={{ textTransform: "none", fontVariant: "normal", fontVariantCaps: "normal" }}
              className={`w-full px-4 py-3 bg-[#121214] border rounded-lg text-white normal-case focus:outline-none transition-all ${
                focused === "name" ? "border-zinc-300 shadow-lg shadow-zinc-500/20" : "border-zinc-700"
              }`}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-zinc-300 mb-2 font-semibold tracking-wider text-sm">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused("")}
              style={{ textTransform: "none", fontVariant: "normal", fontVariantCaps: "normal" }}
              className={`w-full px-4 py-3 bg-[#121214] border rounded-lg text-white normal-case focus:outline-none transition-all ${
                focused === "email" ? "border-zinc-300 shadow-lg shadow-zinc-500/20" : "border-zinc-700"
              }`}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-zinc-300 mb-2 font-semibold tracking-wider text-sm">Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused("")}
              rows={5}
              style={{ textTransform: "none", fontVariant: "normal", fontVariantCaps: "normal" }}
              className={`w-full px-4 py-3 bg-[#121214] border rounded-lg text-white normal-case focus:outline-none transition-all resize-none ${
                focused === "message" ? "border-zinc-300 shadow-lg shadow-zinc-500/20" : "border-zinc-700"
              }`}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group w-full py-4 bg-zinc-200 text-zinc-950 font-bold rounded-lg hover:bg-white hover:scale-[1.01] transition-all hover:shadow-xl hover:shadow-zinc-400/20 relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed tracking-widest text-base"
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
          </button>

          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-500/50 rounded-lg text-red-300 text-center animate-fade-in text-sm">
              {error}
            </div>
          )}

          {submitted && (
            <div className="mt-4 p-3 bg-zinc-800 border border-zinc-500 rounded-lg text-zinc-200 text-center animate-fade-in text-sm tracking-wide">
              Thank you! I'll get back to you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
