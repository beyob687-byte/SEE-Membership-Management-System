import { z } from "zod";

export const institutionalSchema = z.object({
  institutionName: z.string().trim().min(1, "Institution name is required"),
  institutionType: z.string().min(1, "Institution type is required"),
  registrationType: z.string().trim().min(1, "Registration type is required"),
  sector: z.string().trim().min(1, "Sector is required"),
  yearEstablished: z.union([z.number(), z.literal("")]),
  address: z.string().trim().min(1, "Address is required"),
  website: z.string(),
  contactPersonName: z.string().trim().min(1, "Contact person is required"),
  contactPersonPosition: z.string().trim().min(1, "Position is required"),
  thematicFocusAreas: z.string(),
  collaborationAreas: z.array(z.string()),
  beneficiaryGroups: z.string(),
  supportPrograms: z.array(z.string()),
  registrationDocument: z.custom<File | null>(
    (val) => val === null || (typeof File !== "undefined" && val instanceof File),
    "Invalid registration document file"
  ),
  tinDocument: z.custom<File | null>(
    (val) => val === null || (typeof File !== "undefined" && val instanceof File),
    "Invalid TIN document file"
  ),
});

export type InstitutionalSchemaData = z.infer<typeof institutionalSchema>;
