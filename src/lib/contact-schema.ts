import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(1, "Choose a service."),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(20, "Tell us a little more about the project.").max(2500, "Please keep the message under 2,500 characters."),
  consent: z.boolean().refine((value) => value === true, { message: "Please allow us to contact you about this inquiry." }),
  website_hp: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
