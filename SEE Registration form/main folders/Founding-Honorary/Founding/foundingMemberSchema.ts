import { z } from "zod";

export const foundingMemberSchema = z.object({
  status: z.literal("Founding"),

  applicantType: z.enum(["Individual", "Organization"], {
    message: "Please select applicant type",
  }),

  // Optional
  currentPositionTitle: z.string(),
  currentOrganization: z.string(),

  // Mandatory
  foundingRelationship: z
    .string()
    .trim()
    .min(1, "Founding relationship is required"),

  yearOfInvolvement: z
    .string()
    .trim()
    .min(1, "Year of involvement is required"),

  // Conditional
  foundingOrganization: z.string(),

  // Mandatory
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

  // Optional
  supportingEvidence: z.string(),

  // Mandatory
  continuedEngagementInterest: z
    .array(z.string())
    .min(1, "Please select at least one engagement interest"),
});

export type FoundingMemberFormValues = z.infer<
  typeof foundingMemberSchema
>;