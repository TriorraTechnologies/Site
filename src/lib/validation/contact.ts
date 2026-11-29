import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Artificial Intelligence & Machine Learning",
  "Custom Software Development",
  "Web Application Development",
  "Mobile Application Development",
  "SaaS Product Development",
  "Business Process Automation",
  "Cloud & IT Solutions",
  "Technology Consulting",
] as const;

export const BUDGET_OPTIONS = [
  "Prefer to discuss",
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
] as const;

export const contactInquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  companyName: z
    .string()
    .trim()
    .max(160, "Company name must be 160 characters or fewer.")
    .optional()
    .default(""),
  serviceRequired: z
    .string()
    .trim()
    .min(2, "Please select the service you are interested in.")
    .max(120),
  projectBudget: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(15, "Please provide a brief project description (at least 15 characters).")
    .max(4000, "Message must be 4,000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
