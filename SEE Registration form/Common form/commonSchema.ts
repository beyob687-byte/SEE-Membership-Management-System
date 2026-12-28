
import { z } from "zod";

const nationalIdDocumentSchema = z
  .custom<File | null>(
    (value) =>
      value === null ||
      (typeof File !== "undefined" && value instanceof File),
    "Invalid National ID document"
  )
  .superRefine((file, ctx) => {
    if (file === null) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      ctx.addIssue({
        code: "custom",
        message: "Only PDF, JPG, and PNG files are allowed",
      });
    }

    if (file.size > 5 * 1024 * 1024) {
      ctx.addIssue({
        code: "custom",
        message: "File size must not exceed 5 MB",
      });
    }
  });

export const commonSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is required"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address"),

  phone: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s-]/g, ""))
    .pipe(
      z
        .string()
        .regex(
          /^(?:\+251[97]\d{8}|0[97]\d{8})$/,
          "Enter a valid Ethiopian phone number"
        )
    ),

  country: z
    .string()
    .trim()
    .min(2, "Country is required"),

  cityRegion: z
    .string()
    .trim()
    .min(2, "City / Region is required"),

  nationalId: z.string(),

  nationalIdDocument: nationalIdDocumentSchema,

  referralSource: z.string(),

  membershipReasons: z
    .array(z.string())
    .min(1, "Please select at least one reason for joining SEE"),

  areasOfInterest: z
    .array(z.string())
    .min(1, "Please select at least one area of interest"),

  otherInterest: z.string(),
});

export type CommonSchemaData = z.infer<typeof commonSchema>;
