import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100, { message: "Name is too long." }),
  email: z
    .string()
    .email({ message: "Please provide a valid work email address." }),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1, { message: "Please select a service category." }),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, { message: "Please describe your project requirements in at least 10 characters." })
    .max(2000, { message: "Project details message is too long." }),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must agree to allow us to contact you regarding your inquiry.",
  }),
  // Anti-spam honeypot field (must remain empty)
  website_hp: z.string().max(0, { message: "Spam bot submission detected." }).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
