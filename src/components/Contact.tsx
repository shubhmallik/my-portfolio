"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCursor } from "@/context/CursorContext";
import SketchButton from "@/components/SketchButton";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const { setCursorContent, resetCursor } = useCursor();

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
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-gray-700 px-0 py-3 text-text placeholder-gray-600 focus:outline-none focus:border-accent transition-colors font-sans text-base";

  return (
    <section id="contact" className="w-full bg-base py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* Section label */}
        <p className="font-mono text-xs text-gray-600 tracking-widest uppercase mb-6">
          — Get In Touch
        </p>

        {/* Big handwritten headline matching About/Works style */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-hand text-5xl md:text-6xl text-text mb-3 leading-none"
        >
          hey! let's{" "}
          <span className="text-white relative inline-block">
            chat
            {/* Handwritten underline squiggle */}
            <svg
              viewBox="0 0 120 12"
              className="absolute -bottom-3 left-0 w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 8 Q30 2 60 8 Q90 14 118 8"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm font-sans mb-6 max-w-xl"
        >
          Available for full-time internships &amp; interesting freelance projects.
          Drop a message and I'll get back to you.
        </motion.p>

        {/* Divider */}
        <div className="w-full h-px bg-gray-800 mb-8" />

        {/* Form — bare, underline-only inputs matching minimal dark aesthetic */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl space-y-5"
        >
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="font-mono text-[10px] tracking-widest uppercase text-gray-600 block mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              placeholder="John Doe"
              className={inputClass}
              onMouseEnter={() => setCursorContent("Type here")}
              onMouseLeave={resetCursor}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="font-mono text-[10px] tracking-widest uppercase text-gray-600 block mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder="john@example.com"
              className={inputClass}
              onMouseEnter={() => setCursorContent("Type here")}
              onMouseLeave={resetCursor}
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="font-mono text-[10px] tracking-widest uppercase text-gray-600 block mb-2"
            >
              Message
            </label>
            <textarea
              name="message"
              id="message"
              required
              rows={3}
              placeholder="Hello Shubham, I'd love to work with you on..."
              className={`${inputClass} resize-none`}
              onMouseEnter={() => setCursorContent("Type here")}
              onMouseLeave={resetCursor}
            />
          </div>

          {/* Submit */}
          <div className="flex items-center gap-8 flex-wrap pt-2">
            <SketchButton asButton cursorText="Send it!">
              {status === "submitting" ? "Sending... ⏳" : "Send Message →"}
            </SketchButton>

            {/* Direct email fallback */}
            <a
              href="mailto:shubh.mallik@gmail.com"
              className="font-hand text-2xl text-gray-500 hover:text-white transition-colors"
              onMouseEnter={() => setCursorContent("Email me!")}
              onMouseLeave={resetCursor}
            >
              or shubh.mallik@gmail.com →
            </a>
          </div>

          {/* Status messages */}
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 text-emerald-400 font-sans text-sm"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Message sent! I'll get back to you soon.</span>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 text-red-400 font-sans text-sm"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>Something went wrong. Email me directly at shubh.mallik@gmail.com</span>
            </motion.div>
          )}
        </motion.form>

      </div>
    </section>
  );
}
