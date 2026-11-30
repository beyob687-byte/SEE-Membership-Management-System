import { z } from "zod";

export const CONTACT_CATEGORIES = [
  "Registration Assistance",
  "Payment Issues",
  "Membership & Certificates",
  "Account Access",
  "Events & Partnerships",
  "Technical Support",
  "General Inquiry",
  "Other",
] as const;

export const contactInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Name must be 120 characters or fewer."),
  email: z.string().trim().max(254, "Email address is too long.").email("Enter a valid email address."),
  phone: z.string().trim().max(40, "Phone number must be 40 characters or fewer.").optional(),
  category: z.enum(CONTACT_CATEGORIES, { error: "Choose an inquiry category." }),
  applicationId: z.string().trim().max(80, "ID must be 80 characters or fewer.").optional(),
  message: z.string().trim().min(10, "Please add a little more detail (at least 10 characters).").max(5000, "Message must be 5,000 characters or fewer."),
  consent: z.boolean().refine((value) => value, "Please agree to the contact notice before sending."),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;
