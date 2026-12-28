
import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

const requiredDocument = (documentName: string) =>
  z
    .custom<File | null>(
      (value) =>
        value === null ||
        (typeof File !== "undefined" && value instanceof File),
      `Invalid ${documentName} file`
    )
    .refine(
      (file) => file !== null,
      `${documentName} is required`
    )
    .refine(
      (file) => file === null || ALLOWED_FILE_TYPES.includes(file.type),
      `${documentName} must be a PDF, JPG, or PNG file`
    )
    .refine(
      (file) => file === null || file.size <= MAX_FILE_SIZE,
      `${documentName} must not exceed 5 MB`
    );

export const enterpriseSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Company name is required"),

  yearEstablished: z
    .union([z.literal(""), z.number()])
    .refine(
      (value) => value !== "",
      "Please enter the establishment year"
    )
    .refine(
      (value) => typeof value === "number" && Number.isInteger(value),
      "Enter a valid year"
    )
    .refine(
      (value) => typeof value === "number" && value >= 1900,
      "Enter a valid establishment year"
    )
    .refine(
      (value) =>
        typeof value === "number" &&
        value <= new Date().getFullYear(),
      "Year cannot be in the future"
    ),

  legalStatus: z
    .string()
    .min(1, "Please select the legal status"),

  sector: z
    .string()
    .trim()
    .min(1, "Please enter your sector"),

  address: z
    .string()
    .trim()
    .min(2, "Enterprise address is required"),

  contactPersonName: z
    .string()
    .trim()
    .min(2, "Contact person name is required"),

  contactPersonPosition: z
    .string()
    .trim()
    .min(2, "Contact person position is required"),

  // Optional
  websiteOrSocialLinks: z.string(),

  socialEnvironmentalProblem: z
    .string()
    .trim()
    .min(10, "Please describe the problem your enterprise addresses"),

  targetBeneficiaries: z
    .string()
    .trim()
    .min(2, "Please identify your target beneficiaries"),

  // Must confirm the 50% profit-reinvestment statement
  profitReinvestment: z
    .boolean()
    .refine(
      (value) => value === true,
      "Please confirm the 50% profit-reinvestment commitment"
    ),

  // Optional self-assessment selections
  socialEnterpriseCharacteristics: z.array(z.string()),

  // Required supporting documents
  commercialRegistration: requiredDocument(
    "Commercial registration certificate"
  ),

  tinDocument: requiredDocument("TIN document"),
});

export type EnterpriseSchemaData = z.infer<typeof enterpriseSchema>;
