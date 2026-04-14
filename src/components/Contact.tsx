"use client";

import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
      
      if (!endpoint) {
        console.error("Formspree endpoint is not defined in environment variables.");
        setStatus("error");
        return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 bg-base">
      <div className="max-w-4xl w-full mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 flex items-center text-text">
          <span className="text-accent mr-3">/</span> Contact Me
        </h2>

        <div className="bg-surface border border-surface/50 rounded-2xl p-8">
          <p className="text-text/80 mb-8 max-w-xl">
            I&apos;m currently available for full-time internships or interesting freelance projects. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-text/90">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full bg-base border border-surface/80 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-text/90">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="w-full bg-base border border-surface/80 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-text/90">Message</label>
              <textarea
                name="message"
                id="message"
                required
                rows={5}
                className="w-full bg-base border border-surface/80 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                placeholder="Hello Shubham..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="bg-accent hover:bg-accent-hover text-base font-semibold px-8 py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(13,148,136,0.6)] hover:-translate-y-0.5"
            >
              <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
              {status !== "submitting" && <Send className="w-4 h-4" />}
            </button>

            {status === "success" && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center space-x-3 text-emerald-400">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">Message sent successfully! I will get back to you soon.</p>
              </div>
            )}

            {status === "error" && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center space-x-3 text-red-400">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">Oops! Something went wrong. Please try again later or email me directly.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
