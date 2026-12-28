import { z } from "zod";

export const honoraryMemberSchema = z.object({
  // Mandatory
  status: z.literal("Honorary"),

  applicantType: z.enum(["Individual", "Organization"], {
    message: "Please select applicant type",
  }),

  foundingRelationship: z
    .string()
    .trim()
    .min(1, "Founding relationship is required"),

  yearOfInvolvement: z
    .string()
    .trim()
    .min(1, "Year of involvement is required"),

  roleDuringEstablishment: z
    .string()
    .trim()
    .min(1, "Role during establishment is required"),

  natureOfContribution: z
    .array(z.string())
    .min(1, "Please select at least one contribution"),

  keyContributions: z
    .string()
    .trim()
    .min(1, "Key contributions are required"),

  continuedEngagementInterest: z
    .array(z.string())
    .min(1, "Please select at least one engagement interest"),

  // Optional
  currentPositionTitle: z.string(),
  currentOrganization: z.string(),
  supportingEvidence: z.string(),

  // Conditional
  foundingOrganization: z.string(),
});

export type HonoraryMemberFormValues = z.infer<
  typeof honoraryMemberSchema
>;