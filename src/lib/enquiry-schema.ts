import { z } from "zod";
import { ENQUIRY_TYPES } from "./enquiry-types";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Name is too long"),
  email: z.string().trim().max(120, "Email is too long").pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number"),
  type: z.enum(ENQUIRY_TYPES, "Choose what your enquiry is about"),
  interest: z.string().trim().max(160),
  organization: z.string().trim().max(120, "Keep this under 120 characters"),
  subject: z.string().trim().max(120, "Keep the subject under 120 characters"),
  message: z.string().trim().min(10, "Write at least 10 characters").max(2000, "Keep the message under 2000 characters"),
  consent: z.literal(true, "Tick the box so we can contact you"),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0]);
    result[key] ??= issue.message;
  }
  return result as FieldErrors;
}
