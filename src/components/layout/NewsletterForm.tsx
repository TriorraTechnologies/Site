"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text: data.message || "Please enter a valid work email.",
        });
        return;
      }
      setFeedback({ type: "success", text: data.message });
      setEmail("");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4" noValidate>
      <label htmlFor="footer-newsletter" className="sr-only">
        Work email for engineering updates
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="footer-newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email for updates"
          className="w-full rounded-xl border border-silver/20 bg-white/5 px-3.5 py-2.5 text-xs text-white placeholder:text-silver/60 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-electric px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_-4px_rgba(0,212,255,0.6)] disabled:opacity-60"
        >
          {submitting ? "Joining..." : "Subscribe"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          className={`mt-2 flex items-center gap-1.5 text-xs ${
            feedback.type === "success" ? "text-cyan-400" : "text-red-300"
          }`}
        >
          {feedback.type === "success" && (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </p>
      )}
    </form>
  );
}
