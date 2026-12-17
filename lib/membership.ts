import type { CommonFormData } from "@/SEE Registration form/Common form/commonTypes";
import { apiFetch } from "./api";
import { normalizeAuthUser, saveAuthSession, type AuthUser } from "./auth";

export interface BackendMembershipType {
  id: string;
  category: string;
  subcategory: string;
  title: string;
  annual_fee: string;
  currency: string;
  fee_note: string | null;
  is_active: boolean;
}

export interface CreatedApplicationResponse {
  id: string;
  status?: string;
  membership_type_id?: string;
  [key: string]: unknown;
}

export interface RegistrationPayload {
  membershipTypeId: string;
  category: string;
  subcategory: string;
  common: CommonFormData;
  specific: Record<string, unknown>;
  password?: string;
}

export interface RegistrationSubmissionResult {
  success: boolean;
  message?: string;
  applicationId?: string;
  application?: CreatedApplicationResponse;
  token?: string;
  user?: AuthUser;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
];

/**
 * Maps camelCase frontend file field names to exact Multer snake_case field names.
 */
export const FILE_FIELD_TO_MULTER: Record<string, string> = {
  commercialRegistration: "commercial_registration",
  tinDocument: "tin_document",
  studentIdDocument: "student_id_document",
  enrollmentProof: "enrollment_proof",
  registrationDocument: "registration_document",
};

const BACKEND_TO_FRONTEND_FIELD: Record<string, string> = {
  full_name: "fullName",
  email: "email",
  phone: "phone",
  national_id: "nationalId",
  referral_source: "referralSource",
  membership_reasons: "membershipReasons",
  commercial_registration: "commercialRegistration",
  tin_document: "tinDocument",
  student_id_document: "studentIdDocument",
  enrollment_proof: "enrollmentProof",
  registration_document: "registrationDocument",
};

const OPTIONAL_NUMERIC_DETAIL_KEYS = new Set([
  "yearEstablished",
  "graduationYear",
  "volunteerHours",
  "experienceYears",
]);

/**
 * Maps a backend validation error field key back to the frontend form field key.
 */
export function mapBackendFieldToFrontend(key: string): string {
  const cleaned = key.replace(/^details\./, "");
  return BACKEND_TO_FRONTEND_FIELD[cleaned] || cleaned;
}

/**
 * Validates file type and file size (max 5 MB; PDF, JPG, PNG).
 */
export function validateMembershipFile(file: File): {
  valid: boolean;
  error?: string;
} {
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
 * Fetches live membership types from GET /memberships.
 */
export async function fetchMembershipTypes(): Promise<BackendMembershipType[]> {
  const data = await apiFetch<
    BackendMembershipType[] | { memberships?: BackendMembershipType[]; data?: BackendMembershipType[] }
  >("/memberships", { auth: false });

  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    if (Array.isArray(data.memberships)) return data.memberships;
    if (Array.isArray(data.data)) return data.data;
  }
  return [];
}

/**
 * Formats a backend membership type's annual fee & optional fee note for display.
 */
export function formatMembershipFee(
  membershipType?: BackendMembershipType | null,
  fallbackText?: string
): string {
  if (!membershipType) return fallbackText || "";

  const parsedFee = Number(membershipType.annual_fee);
  const currency = membershipType.currency || "ETB";
  const note = membershipType.fee_note?.trim();

  if (Number.isFinite(parsedFee) && parsedFee > 0) {
    const formattedAmount = `${currency} ${parsedFee.toLocaleString("en-US")}/year`;
    return note ? `${formattedAmount} — ${note}` : `Annual fee: ${formattedAmount}`;
  }

  if (note) return note;
  if (Number.isFinite(parsedFee) && parsedFee === 0) {
    return `Annual fee: ${currency} 0`;
  }
  return fallbackText || "";
}

/**
 * Builds the multipart/form-data payload and submits a membership application
 * to POST /applications (requires authenticated Bearer token).
 */
export async function submitRegistration(
  payload: RegistrationPayload
): Promise<RegistrationSubmissionResult> {
  const { membershipTypeId, common, specific } = payload;

  const formData = new FormData();
  formData.append("membership_type_id", membershipTypeId);
  formData.append("full_name", common.fullName.trim());
  formData.append("email", common.email.trim());
  formData.append("phone", common.phone.trim());
  formData.append("national_id", common.nationalId.trim());
  formData.append("referral_source", common.referralSource.trim());
  formData.append(
    "membership_reasons",
    JSON.stringify(common.membershipReasons ?? [])
  );

  // Separate File uploads from JSON details
  const details: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(specific)) {
    const multerField = FILE_FIELD_TO_MULTER[key];
    if (multerField) {
      if (typeof File !== "undefined" && value instanceof File) {
        formData.append(multerField, value);
      }
      continue;
    }

    if (typeof File !== "undefined" && value instanceof File) {
      formData.append(key, value);
      continue;
    }

    if (OPTIONAL_NUMERIC_DETAIL_KEYS.has(key) && value === "") {
      continue;
    }

    details[key] = value;
  }

  formData.append("details", JSON.stringify(details));
  if (payload.password) {
    formData.append("password", payload.password);
  }

  const endpoint = payload.password ? "/applications/apply" : "/applications";
  const created = await apiFetch<Record<string, unknown>>(endpoint, {
    method: "POST",
    auth: !payload.password,
    body: formData,
  });

  let issuedToken: string | undefined;
  let issuedUser: AuthUser | undefined;

  if (
    payload.password &&
    created &&
    typeof created === "object" &&
    "token" in created &&
    typeof created.token === "string" &&
    "user" in created &&
    created.user
  ) {
    const normalizedUser = normalizeAuthUser(created.user);
    if (normalizedUser) {
      issuedToken = created.token;
      issuedUser = normalizedUser;
      saveAuthSession(created.token, normalizedUser);
    }
  }

  const nested =
    created &&
    typeof created === "object" &&
    "application" in created &&
    created.application &&
    typeof created.application === "object"
      ? (created.application as CreatedApplicationResponse)
      : null;

  const application: CreatedApplicationResponse | undefined =
    nested ??
    (created && typeof created === "object" && "id" in created
      ? (created as CreatedApplicationResponse)
      : undefined);

  return {
    success: true,
    message: "Your membership application has been submitted successfully.",
    applicationId: application?.id ? String(application.id) : undefined,
    application,
    ...(issuedToken ? { token: issuedToken } : {}),
    ...(issuedUser ? { user: issuedUser } : {}),
  };
}
