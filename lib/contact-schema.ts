import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "You must enter your name").max(50, "The name must be less than 50 characters"),
  email: z.string().trim().email("You must enter a valid email address"),
  reason: z.string().trim().min(1, "You must enter a reason"),
  notes: z.string().optional(),
});
export type Contact = z.infer<typeof contactSchema>;
export type ContactFormState = {
  success: boolean;
  message: string;
  errors?: Partial<Record<keyof Contact, string[]>>;
};