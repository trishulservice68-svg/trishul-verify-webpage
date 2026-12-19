import { z } from "zod";
import { services } from "./services";

export const serviceOptions = [
  ...services.map((service) => service.title),
  "Multiple services / Not sure",
];

export const volumeOptions = [
  "Not sure yet",
  "Under 50 per month",
  "50 – 200 per month",
  "200 – 500 per month",
  "500 – 1,000 per month",
  "1,000+ per month",
];

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(160, "Company name is too long."),
  designation: z
    .string()
    .trim()
    .min(2, "Please enter your designation.")
    .max(120, "Designation is too long."),
  workEmail: z
    .string()
    .trim()
    .min(1, "Please enter your work email.")
    .email("Please enter a valid work email address.")
    .max(200, "Email is too long."),
  contactNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(20, "Contact number is too long.")
    .regex(/^[+\d][\d\s\-()]{6,19}$/, "Please enter a valid contact number."),
  serviceRequired: z.string().trim().min(1, "Please select a service."),
  monthlyVolume: z.string().optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your requirement.")
    .max(3000, "Message is too long."),
  consent: z
    .boolean()
    .refine((value) => value === true, {
      message: "Please provide consent to be contacted regarding your enquiry.",
    }),
  // Honeypot field — must stay empty. Bots often fill it in.
  website: z.string().max(0, "Invalid submission.").optional(),
});

export type ContactFormValues = z.input<typeof contactSchema>;

export type ContactPayload = z.output<typeof contactSchema>;
