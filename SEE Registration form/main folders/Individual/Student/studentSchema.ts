
import { z } from "zod";

export const studentSchema = z.object({
  // A. Educational Information

  institutionName: z
    .string()
    .trim()
    .min(2, "Name of institution is required"),

  departmentOrField: z
    .string()
    .trim()
    .min(2, "Field of study is required"),

  academicLevel: z
    .enum(["", "Undergraduate", "Postgraduate", "Other"])
    .refine(
      (value) => value !== "",
      "Academic level is required"
    ),

  expectedGraduationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter a valid four-digit graduation year"),

  // B. Membership Fee Option

  paymentOption: z
    .enum(["", "online_payment", "in_kind_service"])
    .refine(
      (value) => value !== "",
      "Please select a membership fee option"
    ),

  preferredServiceAreas: z.array(z.string()),

  // C. Proof of Student Enrollment

  studentIdDocument: z.custom<File | null>(
    (value) =>
      value === null ||
      (typeof File !== "undefined" && value instanceof File),
    "Invalid student enrollment document"
  ),
}).superRefine((data, ctx) => {
  if (
    data.paymentOption === "in_kind_service" &&
    data.preferredServiceAreas.length === 0
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["preferredServiceAreas"],
      message: "Please select at least one preferred service area",
    });
  }

  if (data.studentIdDocument === null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["studentIdDocument"],
      message: "Proof of student enrollment is required",
    });
  }
});

export type StudentSchemaData = z.infer<typeof studentSchema>;
