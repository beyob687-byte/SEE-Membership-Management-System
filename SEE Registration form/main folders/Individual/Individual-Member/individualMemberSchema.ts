
import { z } from "zod";

export const individualMemberSchema = z.object({
  // A. Membership and Professional Information

  membershipType: z
    .enum(["", "Regular Individual", "Student"])
    .refine(
      (value) => value !== "",
      "Individual membership type is required"
    ),

  profession: z
    .string()
    .trim()
    .min(2, "Current occupation is required"),

  organization: z
    .string()
    .trim(),

  linkedinProfile: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" || /^https?:\/\/.+\..+/.test(value),
      "Enter a valid professional profile URL"
    ),

  // B. Additional Professional Information

  relevantExperience: z
    .string()
    .trim(),

  skillsAndExpertise: z
    .string()
    .trim(),

  expectedContribution: z
    .string()
    .trim(),

  // C. Profile Photo (Optional)

  profilePhoto: z.custom<File | null>(
    (value) =>
      value === null ||
      (typeof File !== "undefined" && value instanceof File),
    "Please upload a valid profile photo"
  ),
});

export type IndividualMemberSchemaData = z.infer<
  typeof individualMemberSchema
>;
