"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type FormEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import useSWR from "swr";
import { z } from "zod";

import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api";
import { ROUTES } from "@/lib/routes";
import {
  fetchMembershipTypes,
  formatMembershipFee,
  mapBackendFieldToFrontend,
  submitRegistration,
  type RegistrationSubmissionResult,
} from "@/lib/membership";
import { initializeChapaPayment } from "@/lib/profile";

import CommonForm from "../../../SEE Registration form/Common form/CommonForm";
import type { CommonFormData } from "../../../SEE Registration form/Common form/commonTypes";
import { commonSchema } from "../../../SEE Registration form/Common form/commonSchema";
import {
  RegistrationFieldErrorsProvider,
  type RegistrationFieldErrors,
} from "../../../SEE Registration form/Common form/registrationValidation";

import { membershipOptions } from "../../../SEE Registration form/main folders/membershipOptions";

import EnterpriseForm from "../../../SEE Registration form/main folders/Enterprise/EnterpriseForm";
import type { EnterpriseFormData } from "../../../SEE Registration form/main folders/Enterprise/enterpriseTypes";
import { enterpriseSchema } from "../../../SEE Registration form/main folders/Enterprise/enterpriseSchema";

import StudentForm from "../../../SEE Registration form/main folders/Individual/Student/StudentForm";
import type { StudentFormData } from "../../../SEE Registration form/main folders/Individual/Student/studentTypes";
import { studentSchema } from "../../../SEE Registration form/main folders/Individual/Student/studentSchema";

import IndividualMemberForm from "../../../SEE Registration form/main folders/Individual/Individual-Member/IndividualMemberForm";
import type { IndividualMemberFormData } from "../../../SEE Registration form/main folders/Individual/Individual-Member/individualMemberTypes";
import { individualMemberSchema } from "../../../SEE Registration form/main folders/Individual/Individual-Member/individualMemberSchema";

import InstitutionalForm from "../../../SEE Registration form/main folders/Institutional/InstitutionalForm";
import type { InstitutionalFormData } from "../../../SEE Registration form/main folders/Institutional/institutionalTypes";
import { institutionalSchema } from "../../../SEE Registration form/main folders/Institutional/institutionalSchema";

import FoundingMemberForm from "../../../SEE Registration form/main folders/Founding-Honorary/Founding/FoundingMemberForm";
import type { FoundingMemberFormData } from "../../../SEE Registration form/main folders/Founding-Honorary/Founding/foundingMemberTypes";
import { foundingMemberSchema } from "../../../SEE Registration form/main folders/Founding-Honorary/Founding/foundingMemberSchema";

import HonoraryMemberForm from "../../../SEE Registration form/main folders/Founding-Honorary/Honorary/HonoraryMemberForm";
import type { HonoraryMemberFormData } from "../../../SEE Registration form/main folders/Founding-Honorary/Honorary/honoraryMemberTypes";
import { honoraryMemberSchema } from "../../../SEE Registration form/main folders/Founding-Honorary/Honorary/honoraryMemberSchema";

import "../../../SEE Registration form/styles/common-membership.css";

// Helper to extract Zod issues into field errors map
function getFieldErrors(
  issues: readonly { path: PropertyKey[]; message: string }[]
): RegistrationFieldErrors {
  const fieldErrors: RegistrationFieldErrors = {};
  for (const issue of issues) {
    const fieldName = issue.path.map(String).join(".");
    if (fieldName && !fieldErrors[fieldName]) {
      fieldErrors[fieldName] = issue.message;
    }
  }
  return fieldErrors;
}

// Initial default state for Common Form
const initialCommonData: CommonFormData = {
  fullName: "",
  email: "",
  phone: "",
  nationalId: "",
  referralSource: "",
  membershipReasons: [],
};

// Initial default states for membership-specific types
const defaultEnterpriseData: EnterpriseFormData = {
  companyName: "",
  yearEstablished: "",
  legalStatus: "",
  sector: "",
  address: "",
  contactPersonName: "",
  contactPersonPosition: "",
  websiteOrSocialLinks: "",
  socialEnvironmentalProblem: "",
  targetBeneficiaries: "",
  profitReinvestment: false,
  socialEnterpriseCharacteristics: [],
  commercialRegistration: null,
  tinDocument: null,
};

const defaultStudentData: StudentFormData = {
  institutionName: "",
  departmentOrField: "",
  graduationYear: "",
  studentId: "",
  projectName: "",
  projectDescription: "",
  volunteerTrack: false,
  preferredVolunteerServices: [],
  volunteerHours: "",
  studentIdDocument: null,
  enrollmentProof: null,
};

const defaultIndividualMemberData: IndividualMemberFormData = {
  profession: "",
  organization: "",
  jobTitle: "",
  areaOfExpertise: "",
  experienceYears: "",
  skills: [],
  supportInterests: [],
};

const defaultInstitutionalData: InstitutionalFormData = {
  institutionName: "",
  institutionType: "",
  registrationType: "",
  sector: "",
  yearEstablished: "",
  address: "",
  website: "",
  contactPersonName: "",
  contactPersonPosition: "",
  thematicFocusAreas: "",
  collaborationAreas: [],
  beneficiaryGroups: "",
  supportPrograms: [],
  registrationDocument: null,
  tinDocument: null,
};

const defaultFoundingData: FoundingMemberFormData = {
  organizationName: "",
  foundingStatus: "",
  yearJoinedInceptionTeam: "",
  executivePositionOrBoardRole: "",
  historicalGovernanceRole: "",
  strategicTrackRecord: "",
};

const defaultHonoraryData: HonoraryMemberFormData = {
  nomineeName: "",
  organization: "",
  recognitionReason: "",
  contributionToSEE: "",
};

interface MembershipConfigEntry {
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Form: ComponentType<any>;
  schema: z.ZodTypeAny;
  defaultValues: Record<string, unknown>;
}

function findTitleFromOptions(catId: string, subId: string): string {
  const category = membershipOptions.find((c) => c.id === catId);
  const subcategory = category?.subcategories.find((s) => s.id === subId);
  return subcategory?.title || `${catId} - ${subId}`;
}

function findFeeFromOptions(catId: string, subId: string): string {
  const category = membershipOptions.find((c) => c.id === catId);
  const subcategory = category?.subcategories.find((s) => s.id === subId);
  return subcategory?.fee || "";
}

const membershipConfigMap: Record<string, MembershipConfigEntry> = {
  "enterprise/early-stage": {
    title: findTitleFromOptions("enterprise", "early-stage"),
    Form: EnterpriseForm,
    schema: enterpriseSchema,
    defaultValues: defaultEnterpriseData as unknown as Record<string, unknown>,
  },
  "enterprise/established": {
    title: findTitleFromOptions("enterprise", "established"),
    Form: EnterpriseForm,
    schema: enterpriseSchema,
    defaultValues: defaultEnterpriseData as unknown as Record<string, unknown>,
  },
  "individual/student": {
    title: findTitleFromOptions("individual", "student"),
    Form: StudentForm,
    schema: studentSchema,
    defaultValues: defaultStudentData as unknown as Record<string, unknown>,
  },
  "individual/individual-member": {
    title: findTitleFromOptions("individual", "individual-member"),
    Form: IndividualMemberForm,
    schema: individualMemberSchema,
    defaultValues: defaultIndividualMemberData as unknown as Record<
      string,
      unknown
    >,
  },
  "institutional/small-institution": {
    title: findTitleFromOptions("institutional", "small-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<
      string,
      unknown
    >,
  },
  "institutional/medium-institution": {
    title: findTitleFromOptions("institutional", "medium-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<
      string,
      unknown
    >,
  },
  "institutional/large-institution": {
    title: findTitleFromOptions("institutional", "large-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<
      string,
      unknown
    >,
  },
  "founding-honorary/founding": {
    title: findTitleFromOptions("founding-honorary", "founding"),
    Form: FoundingMemberForm,
    schema: foundingMemberSchema,
    defaultValues: defaultFoundingData as unknown as Record<string, unknown>,
  },
  "founding-honorary/honorary": {
    title: findTitleFromOptions("founding-honorary", "honorary"),
    Form: HonoraryMemberForm,
    schema: honoraryMemberSchema,
    defaultValues: defaultHonoraryData as unknown as Record<string, unknown>,
  },
};

function focusFirstInvalidField(
  form: HTMLFormElement,
  errors: RegistrationFieldErrors
) {
  const firstInvalidField = Array.from(
    form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input, select, textarea")
  ).find((field) => {
    const fieldName =
      field.dataset.validationField || field.getAttribute("name");
    return fieldName ? Boolean(errors[fieldName]) : false;
  });

  if (firstInvalidField) {
    window.requestAnimationFrame(() => {
      firstInvalidField.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      firstInvalidField.focus({ preventScroll: true });
    });
  }
}

function RegistrationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    applySession,
    logout,
  } = useAuth();
  const [accountPassword, setAccountPassword] = useState("");
  const [accountConfirmPassword, setAccountConfirmPassword] = useState("");

  const category = searchParams.get("category") || "";
  const subcategory = searchParams.get("subcategory") || "";
  const configKey = `${category}/${subcategory}`;
  const config = membershipConfigMap[configKey];

  const {
    data: liveMemberships,
    error: membershipsError,
    isLoading: loadingMemberships,
  } = useSWR("/memberships", fetchMembershipTypes, {
    revalidateOnFocus: false,
  });

  const matchedMembershipType = useMemo(() => {
    if (!liveMemberships || !subcategory) return null;
    return (
      liveMemberships.find(
        (item) =>
          item.subcategory?.trim().toLowerCase() ===
          subcategory.trim().toLowerCase()
      ) ?? null
    );
  }, [liveMemberships, subcategory]);

  // Common Form data state
  const [commonData, setCommonData] =
    useState<CommonFormData>(initialCommonData);

  // Prefill full name and email from authenticated user when empty
  useEffect(() => {
    if (!user) return;
    setCommonData((prev) => ({
      ...prev,
      fullName: prev.fullName || user.full_name || "",
      email: prev.email || user.email || "",
    }));
  }, [user]);

  // Single state object for the selected type's data
  const [specificData, setSpecificData] = useState<Record<string, unknown>>(
    () => (config ? { ...config.defaultValues } : {})
  );

  // Submission & Validation States
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [backendFieldErrors, setBackendFieldErrors] =
    useState<RegistrationFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStage, setSubmitStage] = useState<string>("");
  const [submittedResult, setSubmittedResult] =
    useState<RegistrationSubmissionResult | null>(null);
  const [errorSummary, setErrorSummary] = useState<string | null>(null);

  // Reset specific data whenever the category/subcategory selection changes
  useEffect(() => {
    if (config) {
      setSpecificData({ ...config.defaultValues });
    }
    setValidationAttempted(false);
    setBackendFieldErrors({});
    setErrorSummary(null);
  }, [configKey, config]);

  // Run validation using commonSchema + active configuration schema
  const validatedFieldErrors = useMemo(() => {
    const commonResult = commonSchema.safeParse(commonData);
    const errors: RegistrationFieldErrors = commonResult.success
      ? {}
      : getFieldErrors(commonResult.error.issues);

    if (config) {
      const specificResult = config.schema.safeParse(specificData);
      if (!specificResult.success) {
        Object.assign(errors, getFieldErrors(specificResult.error.issues));
      }
    }

    return errors;
  }, [commonData, specificData, config]);

  const combinedErrors = useMemo<RegistrationFieldErrors>(() => {
    if (!validationAttempted && Object.keys(backendFieldErrors).length === 0) {
      return {};
    }
    return {
      ...(validationAttempted ? validatedFieldErrors : {}),
      ...backendFieldErrors,
    };
  }, [validationAttempted, validatedFieldErrors, backendFieldErrors]);

  const currentRegistrationPath = useMemo(() => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (subcategory) params.set("subcategory", subcategory);
    const qs = params.toString();
    return qs ? `${ROUTES.REGISTRATION}?${qs}` : ROUTES.REGISTRATION;
  }, [category, subcategory]);

  const loginHref = `${ROUTES.LOGIN}?next=${encodeURIComponent(currentRegistrationPath)}`;

  // Submit Handler
  const handleRegistrationSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setValidationAttempted(true);
    setBackendFieldErrors({});

    const form = event.currentTarget;

    if (!matchedMembershipType?.id) {
      setErrorSummary(
        "Could not resolve this membership tier from the server. Please refresh the page or make sure the backend API is running."
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const errorCount = Object.keys(validatedFieldErrors).length;
    if (errorCount > 0) {
      setErrorSummary(
        `Please correct the ${errorCount} error${errorCount > 1 ? "s" : ""} highlighted in the form below.`
      );
      focusFirstInvalidField(form, validatedFieldErrors);
      return;
    }

    if (!isAuthenticated) {
      if (accountPassword.length < 6) {
        setErrorSummary(
          "Password must be at least 6 characters to create your account."
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (accountPassword !== accountConfirmPassword) {
        setErrorSummary("Passwords do not match.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    setErrorSummary(null);
    setIsSubmitting(true);
    setSubmitStage("Uploading documents and submitting application...");

    try {
      const result = await submitRegistration({
        membershipTypeId: matchedMembershipType.id,
        category,
        subcategory,
        common: commonData,
        specific: specificData,
        password: !isAuthenticated ? accountPassword : undefined,
      });

      if (result.token && result.user) {
        applySession(result.token, result.user);
      }

      const appPayments = Array.isArray(result.application?.payments)
        ? (result.application.payments as Array<{ id?: string; status?: string }>)
        : [];
      const pendingPayment = appPayments.find(
        (p) => p && typeof p.id === "string" && (p.status || "").toLowerCase() === "pending"
      );

      if (pendingPayment?.id) {
        try {
          setSubmitStage("Initializing Chapa checkout...");
          const returnUrl =
            typeof window !== "undefined"
              ? `${window.location.origin}/profile/payment-callback`
              : undefined;
          const chapa = await initializeChapaPayment(pendingPayment.id, returnUrl);
          if (chapa.checkout_url) {
            setSubmitStage("Redirecting to Chapa payment...");
            window.location.href = chapa.checkout_url;
            return;
          }
        } catch {
          // Fall back to /profile where the user can retry Chapa payment
        }
      }

      setSubmitStage("Application submitted! Redirecting to your profile...");
      setSubmittedResult(result);
      router.push(ROUTES.PROFILE);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          logout();
          setErrorSummary(
            "Your session has expired. Please sign in again to submit your application."
          );
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        const mappedErrors: RegistrationFieldErrors = {};
        for (const [key, msg] of Object.entries(err.fieldErrors || {})) {
          mappedErrors[mapBackendFieldToFrontend(key)] = msg;
        }
        setBackendFieldErrors(mappedErrors);
        setErrorSummary(err.message);

        if (Object.keys(mappedErrors).length > 0) {
          focusFirstInvalidField(form, mappedErrors);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        setErrorSummary(
          "An unexpected error occurred while submitting your application. Please try again."
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // 1. Success State Screen (also redirects to /profile)
  if (submittedResult?.success) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-gray-200/80 bg-white p-8 sm:p-12 text-center shadow-sm animate-event-fade-up"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#007a6e]/10 text-[#007a6e] mb-6">
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-[#007a6e]">
            Registration Received
          </span>

          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
            Application Submitted
          </h1>

          <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-lg mx-auto">
            Thank you for applying for Social Enterprise Ethiopia membership.
            Redirecting you to your member profile dashboard to track your
            application status...
          </p>

          {submittedResult.applicationId && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gray-100 px-3.5 py-1.5 text-xs font-mono font-medium text-gray-700">
              <span>Application ID:</span>
              <strong className="text-black">
                {submittedResult.applicationId}
              </strong>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ROUTES.PROFILE}
              className="btn-primary text-sm sm:text-base px-8 py-3 rounded-xl shadow-sm inline-flex"
            >
              Go to Member Profile
            </Link>
            <Link
              href={ROUTES.HOME}
              className="btn-outline text-sm sm:text-base px-6 py-3 rounded-xl inline-flex"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // 2. Fallback: No Membership Selected Screen
  if (!category || !subcategory || !config) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="rounded-2xl border border-gray-200/80 bg-white p-8 sm:p-12 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#007a6e]/10 text-[#007a6e] mb-5">
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            No Membership Selected
          </h1>

          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            Please return to the membership selection page to choose a category
            and membership type first.
          </p>

          <div className="mt-8">
            <Link
              href={ROUTES.MEMBERSHIP}
              className="btn-primary text-sm sm:text-base px-6 py-3 rounded-xl shadow-sm inline-flex"
            >
              Back to Membership Selection
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const { Form: SpecificForm, title: fallbackTitle } = config;
  const membershipTitle = matchedMembershipType?.title || fallbackTitle;
  const displayFee = formatMembershipFee(
    matchedMembershipType,
    findFeeFromOptions(category, subcategory)
  );

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <form
        className="membership-registration__content"
        onSubmit={handleRegistrationSubmit}
        noValidate
      >
        <RegistrationFieldErrorsProvider errors={combinedErrors}>
          {/* Header */}
          <header className="membership-registration__header">
            <p className="membership-registration__eyebrow">
              SEE Membership Registration
            </p>
            <h1>Registration Form</h1>
            <p>
              Complete the information below to apply for your SEE membership
              certificate.
            </p>
          </header>

          {/* Returning Member Prompt for Unauthenticated Users */}
          {!authLoading && !isAuthenticated && (
            <div
              role="status"
              className="rounded-2xl border border-[#007a6e]/20 bg-[#f0f8f7]/60 p-4 sm:p-5 text-sm text-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-slate-900">
                  New to SEE? Complete this form and set your password at the bottom.
                </p>
                <p className="text-xs sm:text-sm text-slate-600">
                  Your member account and application will be created together on submission.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={loginHref}
                  className="btn-outline bg-white text-xs sm:text-sm px-4 py-2 rounded-xl whitespace-nowrap"
                >
                  Already have an account? Sign In
                </Link>
              </div>
            </div>
          )}

          {/* Backend membership lookup warning */}
          {!loadingMemberships && (membershipsError || !matchedMembershipType) && (
            <div
              role="alert"
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900"
            >
              Unable to load live tier details from the SEE server. Please ensure
              the backend API is running before submitting your application.
            </div>
          )}

          {/* Error Summary Banner if attempted and failed */}
          {errorSummary && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 flex items-start space-x-3 shadow-xs"
            >
              <svg
                className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
              <div>
                <strong className="font-semibold">
                  Submission Attention Needed:
                </strong>{" "}
                {errorSummary}
              </div>
            </div>
          )}

          {/* Selected Membership Summary Card with live fee & "Change membership type" link */}
          <section className="membership-selected-card">
            <div>
              <p className="membership-selected-card__label">
                Selected Membership
              </p>
              <h2 className="membership-selected-card__title">
                {membershipTitle}
              </h2>
              {displayFee && (
                <p className="mt-1.5 inline-flex items-center rounded-lg bg-[#007a6e]/10 px-2.5 py-1 text-xs font-semibold text-[#007a6e]">
                  {loadingMemberships ? "Loading live fee..." : displayFee}
                </p>
              )}
            </div>
            <Link
              href={ROUTES.MEMBERSHIP}
              className="text-xs sm:text-sm font-semibold text-[#007a6e] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] rounded-sm py-1 px-1.5"
            >
              Change membership type →
            </Link>
          </section>

          {/* Common Form Card */}
          <section className="membership-form-card">
            <div className="membership-form-card__header">
              <h2>Common Information</h2>
              <p>
                This information is required for all membership categories.
              </p>
            </div>
            <CommonForm value={commonData} onChange={setCommonData} />
          </section>

          {/* Membership-Specific Form Card */}
          <section className="membership-form-card">
            <div className="membership-form-card__header">
              <h2>Membership-Specific Information</h2>
              <p>
                Complete the specific details required for {membershipTitle}.
              </p>
            </div>

            <SpecificForm
              value={specificData}
              onChange={(updated: Record<string, unknown>) =>
                setSpecificData((prev) => ({ ...prev, ...updated }))
              }
            />

            {/* Upload / Submission Progress Indicator */}
            {isSubmitting && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-[#007a6e]/25 bg-[#f0f8f7] p-4 space-y-2"
              >
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#007a6e]">
                  <svg
                    className="animate-spin h-4 w-4 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>{submitStage || "Submitting application..."}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#007a6e]/15">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-[#007a6e]" />
                </div>
              </div>
            )}

            {/* Inline Account Creation for Unauthenticated Applicants */}
            {!authLoading && !isAuthenticated && (
              <div className="mt-8 p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3.5">
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                    Create Your Member Account
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                    Set a password for{" "}
                    <strong className="text-gray-800">
                      {commonData.email.trim() || "your email address"}
                    </strong>{" "}
                    to access your profile, pay your membership fee, and download your certificate.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reg-account-password"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Password *
                    </label>
                    <input
                      id="reg-account-password"
                      type="password"
                      autoComplete="new-password"
                      value={accountPassword}
                      onChange={(e) => setAccountPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      minLength={6}
                      required={!isAuthenticated}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007a6e]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-account-confirm-password"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Confirm Password *
                    </label>
                    <input
                      id="reg-account-confirm-password"
                      type="password"
                      autoComplete="new-password"
                      value={accountConfirmPassword}
                      onChange={(e) => setAccountConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      minLength={6}
                      required={!isAuthenticated}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007a6e]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Submit Action */}
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {isAuthenticated && user ? (
                <span className="text-xs text-gray-500">
                  Signed in as{" "}
                  <strong className="text-gray-800">{user.email}</strong>
                </span>
              ) : (
                <span className="text-xs text-gray-500">
                  Submitting creates your SEE member account and application together.
                </span>
              )}

              <button
                type="submit"
                disabled={isSubmitting || loadingMemberships}
                className="btn-primary min-h-[3rem] px-8 py-3 text-base font-semibold rounded-xl shadow-sm w-full sm:w-auto cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    Uploading &amp; Submitting...
                  </span>
                ) : (
                  "Submit Registration"
                )}
              </button>
            </div>
          </section>
        </RegistrationFieldErrorsProvider>
      </form>
    </main>
  );
}

export default function RegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center text-gray-500">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#007a6e]/20 border-t-[#007a6e]" />
          <p className="mt-3 text-sm">Loading registration form...</p>
        </div>
      }
    >
      <RegistrationContent />
    </Suspense>
  );
}
