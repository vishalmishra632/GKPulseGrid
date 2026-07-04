import { z } from "zod";
import { serviceIds } from "@/content/services";

/** Shared validation for the public contact form — used by the client form and
 *  the server route handler so both trust the same shape. */
export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Enter a valid email address").max(120),
  phone: z
    .union([z.literal(""), z.string().trim().min(7, "Enter a valid phone number").max(20)])
    .optional(),
  service: z.enum([...serviceIds, "other"]),
  message: z.string().trim().min(10, "Tell us a little about your project").max(2000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Name of the hidden anti-spam field. Genuine users always leave it empty;
 *  it lives outside the schema so a filled value is inspected, not stripped. */
export const honeypotField = "website";
