import type { CommonFormData } from "@/SEE Registration form/Common form/commonTypes";

export interface RegistrationPayload {
  category: string;
  subcategory: string;
  common: CommonFormData;
  specific: Record<string, unknown>;
}

export interface RegistrationSubmissionResult {
  success: boolean;
  message?: string;
  applicationId?: string;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

/**
 * Validates file type and file size (max 5 MB; PDF, JPG, PNG).
 */
export function validateMembershipFile(file: File): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
    };
  }

  const mimeType = file.type.toLowerCase();
  const fileExt = file.name.split(".").pop()?.toLowerCase();

  const isMimeAllowed = ALLOWED_MIME_TYPES.includes(mimeType);
  const isExtAllowed = ["pdf", "jpg", "jpeg", "png"].includes(fileExt || "");

  if (!isMimeAllowed && !isExtAllowed) {
    return {
      valid: false,
      error: "Only PDF, JPG, and PNG files are allowed.",
    };
  }

  return { valid: true };
}

/**
 * Handles membership registration submission.
 * Frontend stub with a simulated network delay and clean TODO for future Supabase / backend integration.
 */
export async function submitRegistration(
  payload: RegistrationPayload
): Promise<RegistrationSubmissionResult> {
  // TODO: Connect to future Supabase / backend API endpoint (e.g. POST /api/memberships/register)
  // Example future implementation:
  // const supabase = createClient();
  // const { data, error } = await supabase.from('memberships').insert({ ...payload });
  // if (error) throw new Error(error.message);

  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    success: true,
    message: "Your application has been received successfully.",
    applicationId: `SEE-${Date.now().toString(36).toUpperCase()}`,
  };
}
