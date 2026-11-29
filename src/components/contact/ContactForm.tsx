"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
} from "@/lib/validation/contact";

interface FormState {
  fullName: string;
  email: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<keyof FormState, string[]>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";
  const mountedAtRef = useRef<number>(Date.now());

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    companyName: "",
    serviceRequired: SERVICE_OPTIONS[0],
    projectBudget: BUDGET_OPTIONS[0],
    message: "",
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    inquiryId?: string;
  } | null>(null);

  useEffect(() => {
    if (!initialServiceParam) return;
    const match = SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(initialServiceParam.toLowerCase())
    );
    if (match) {
      setForm((prev) => ({ ...prev, serviceRequired: match }));
    }
  }, [initialServiceParam]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    // Lightweight bot protection: reject instant automated submits (< 1.2s)
    if (Date.now() - mountedAtRef.current < 1200) {
      setSubmitting(false);
      setStatusMessage({
        type: "error",
        text: "Please take a moment to review your inquiry before submitting.",
      });
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors as FieldErrors);
        }
        setStatusMessage({
          type: "error",
          text:
            data.message ||
            "Could not submit your inquiry. Please verify your inputs.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message,
        inquiryId: data.inquiryId,
      });

      setForm({
        fullName: "",
        email: "",
        companyName: "",
        serviceRequired: SERVICE_OPTIONS[0],
        projectBudget: BUDGET_OPTIONS[0],
        message: "",
        website: "",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-4 py-3 text-sm text-midnight placeholder:text-slate-400 transition-colors focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-white/15 dark:bg-midnight/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-midnight dark:focus:ring-cyan-400/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card p-7 sm:p-9"
      aria-label="Project inquiry form"
    >
      <h2 className="font-display text-2xl font-bold text-midnight dark:text-white">
        Tell Us About Your Project
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Share your goals and technical context. All fields marked with{" "}
        <span className="text-electric dark:text-cyan-400">*</span> are required.
      </p>

      {/* Honeypot field hidden from users and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {statusMessage && (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <div>
            <p className="font-medium">{statusMessage.text}</p>
            {statusMessage.inquiryId && (
              <p className="mt-1 font-mono text-xs opacity-80">
                Reference ID: {statusMessage.inquiryId}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Full Name <span className="text-electric dark:text-cyan-400">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={inputBase}
          />
          {fieldErrors.fullName?.[0] && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.fullName[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Email Address <span className="text-electric dark:text-cyan-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputBase}
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Company Name (Optional)
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Organization or venture"
            value={form.companyName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.companyName)}
            className={inputBase}
          />
          {fieldErrors.companyName?.[0] && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.companyName[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Service Interested In <span className="text-electric dark:text-cyan-400">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.serviceRequired)}
            className={inputBase}
          >
            {SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired?.[0] && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.serviceRequired[0]}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="projectBudget"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Project Budget (Optional)
          </label>
          <select
            id="projectBudget"
            name="projectBudget"
            value={form.projectBudget}
            onChange={handleChange}
            className={inputBase}
          >
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Message <span className="text-electric dark:text-cyan-400">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Describe your product goals, timeline, and any technical requirements..."
            value={form.message}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.message)}
            className={inputBase}
          />
          {fieldErrors.message?.[0] && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.message[0]}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Protected with honeypot spam defense, validation, and rate limiting.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
