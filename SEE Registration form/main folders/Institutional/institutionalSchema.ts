
import { z } from "zod";

// File validation
const requiredFileSchema = z.custom<File>(
  (value) =>
    typeof File !== "undefined" && value instanceof File,
  "This document is required"
);

const optionalFileSchema = z.custom<File | null>(
  (value) =>
    value === null ||
    (typeof File !== "undefined" && value instanceof File)
);

export const institutionalSchema = z
  .object({
    // A. Institutional Information
    institutionType: z
      .string()
      .min(1, "Institution type is required"),

    yearEstablished: z
      .union([z.number(), z.literal("")])
      .refine(
        (value) =>
          typeof value === "number" &&
          Number.isInteger(value) &&
          value >= 1900 &&
          value <= new Date().getFullYear(),
        "Enter a valid year of establishment"
      ),

    legalRegistrationType: z
      .string()
      .trim()
      .min(1, "Legal registration type is required"),

    registrationNumber: z.string().trim(),

    governmentBodyEstablishedByLaw: z.boolean(),

    physicalAddress: z
      .string()
      .trim()
      .min(1, "Physical address is required"),

    fullTimeStaffCount: z
      .union([z.number(), z.literal("")])
      .refine(
        (value) =>
          typeof value === "number" &&
          Number.isInteger(value) &&
          value >= 1,
        "Enter at least 1 full-time staff member"
      ),

    annualBudgetRange: z.string(),
    website: z.string(),

    institutionalProfileText: z
      .string()
      .trim()
      .min(1, "Institutional profile is required"),

    institutionLogo: optionalFileSchema,

    // B. Engagement and Interests
    mainAreasOfWork: z
      .string()
      .trim()
      .min(1, "Main areas of work are required"),

    geographicCoverage: z
      .string()
      .trim()
      .min(1, "Geographic coverage is required"),

    relevantExperience: z.string(),

    areasOfCollaboration: z
      .string()
      .trim()
      .min(1, "Areas of collaboration are required"),

    expectedContribution: z
      .string()
      .trim()
      .min(1, "Expected contribution is required"),

    partnershipInterests: z.string(),

    previousEngagement: z.enum(["", "Yes", "No"]),

    // C. Authorized Representative
    contactPersonName: z
      .string()
      .trim()
      .min(1, "Representative's full name is required"),

    contactPersonPosition: z
      .string()
      .trim()
      .min(1, "Representative's position is required"),

    representativeEmail: z
      .string()
      .trim()
      .email("Enter a valid representative email"),

    representativePhone: z
      .string()
      .trim()
      .min(1, "Representative's phone number is required"),

    alternativeContact: z.string(),

    representativeIsLegalHead: z.boolean(),

    // D. Supporting Documents
    registrationCertificate: optionalFileSchema,

    institutionalProfile: requiredFileSchema,

    authorizationLetter: optionalFileSchema,
  })
  .superRefine((data, ctx) => {
    // Registration number is not required for
    // government bodies established by law.
    if (
      !(
        data.institutionType === "Government Body" &&
        data.governmentBodyEstablishedByLaw
      ) &&
      !data.registrationNumber
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["registrationNumber"],
        message: "Registration number is required",
      });
    }

    // Authorization letter is required when the
    // representative is not the institution's legal head.
    if (
      !data.representativeIsLegalHead &&
      data.authorizationLetter === null
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["authorizationLetter"],
        message:
          "Authorization letter is required when the representative is not the legal head",
      });
    }
  });

export type InstitutionalSchemaData = z.infer<
  typeof institutionalSchema
>;
