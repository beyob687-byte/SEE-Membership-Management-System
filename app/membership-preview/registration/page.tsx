"use client";

import { Suspense, useEffect, useMemo, useState, type ComponentType, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { z } from "zod";

import { ROUTES } from "@/lib/routes";
import { submitRegistration, type RegistrationSubmissionResult } from "@/lib/membership";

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
function getFieldErrors(issues: readonly { path: PropertyKey[]; message: string }[]): RegistrationFieldErrors {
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

// Unified configuration entry interface
interface MembershipConfigEntry {
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Form: ComponentType<any>;
  schema: z.ZodTypeAny;
  defaultValues: Record<string, unknown>;
}

// Helper to look up title from membershipOptions
function findTitleFromOptions(catId: string, subId: string): string {
  const category = membershipOptions.find((c) => c.id === catId);
  const subcategory = category?.subcategories.find((s) => s.id === subId);
  return subcategory?.title || `${catId} - ${subId}`;
}

// Single configuration map keyed by "category/subcategory"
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
    defaultValues: defaultIndividualMemberData as unknown as Record<string, unknown>,
  },
  "institutional/small-institution": {
    title: findTitleFromOptions("institutional", "small-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<string, unknown>,
  },
  "institutional/medium-institution": {
    title: findTitleFromOptions("institutional", "medium-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<string, unknown>,
  },
  "institutional/large-institution": {
    title: findTitleFromOptions("institutional", "large-institution"),
    Form: InstitutionalForm,
    schema: institutionalSchema,
    defaultValues: defaultInstitutionalData as unknown as Record<string, unknown>,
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

function RegistrationContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const subcategory = searchParams.get("subcategory") || "";
  const configKey = `${category}/${subcategory}`;
  const config = membershipConfigMap[configKey];

  // Common Form data state
  const [commonData, setCommonData] = useState<CommonFormData>(initialCommonData);

  // Single state object for the selected type's data
  const [specificData, setSpecificData] = useState<Record<string, unknown>>(() =>
    config ? { ...config.defaultValues } : {}
  );

  // Reset specific data whenever the category/subcategory selection changes
  useEffect(() => {
    if (config) {
      setSpecificData({ ...config.defaultValues });
    }
    setValidationAttempted(false);
    setErrorSummary(null);
  }, [configKey]);

  // Submission & Validation States
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<RegistrationSubmissionResult | null>(null);
  const [errorSummary, setErrorSummary] = useState<string | null>(null);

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

  // Submit Handler
  const handleRegistrationSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationAttempted(true);

    const form = event.currentTarget;
    const errorCount = Object.keys(validatedFieldErrors).length;

    if (errorCount > 0) {
      setErrorSummary(
        `Please correct the ${errorCount} error${errorCount > 1 ? "s" : ""} highlighted in the form below.`
      );

      // Find and focus first invalid field smoothly
      const firstInvalidField = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          "input, select, textarea"
        )
      ).find((field) => {
        const fieldName =
          field.dataset.validationField || field.getAttribute("name");
        return fieldName ? Boolean(validatedFieldErrors[fieldName]) : false;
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
      return;
    }

    setErrorSummary(null);
    setIsSubmitting(true);

    try {
      const result = await submitRegistration({
        category,
        subcategory,
        common: commonData,
        specific: specificData,
      });

      setSubmittedResult(result);
    } catch {
      setErrorSummary("An unexpected error occurred while submitting your application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 1. Success State Screen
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
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-[#007a6e]">
            Registration Received
          </span>

          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
            Application Submitted
          </h1>

          <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-lg mx-auto">
            Thank you for applying for Social Enterprise Ethiopia membership. Our team will
            review your submitted details and documents and reach out with verification and next steps.
          </p>

          {submittedResult.applicationId && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gray-100 px-3.5 py-1.5 text-xs font-mono font-medium text-gray-700">
              <span>Application ID:</span>
              <strong className="text-black">{submittedResult.applicationId}</strong>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-100">
            <Link
              href={ROUTES.HOME}
              className="btn-primary text-sm sm:text-base px-8 py-3 rounded-xl shadow-sm inline-flex"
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
            Please return to the membership selection page to choose a category and membership type first.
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

  const { Form: SpecificForm, title: membershipTitle } = config;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <form
        className="membership-registration__content"
        onSubmit={handleRegistrationSubmit}
        noValidate
      >
        <RegistrationFieldErrorsProvider
          errors={validationAttempted ? validatedFieldErrors : {}}
        >
          {/* Header */}
          <header className="membership-registration__header">
            <p className="membership-registration__eyebrow">
              SEE Membership Registration
            </p>
            <h1>Registration Form</h1>
            <p>Complete the information below to apply for your SEE membership certificate.</p>
          </header>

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
                <strong className="font-semibold">Incomplete Application:</strong> {errorSummary}
              </div>
            </div>
          )}

          {/* Selected Membership Summary Card with "Change membership type" link */}
          <section className="membership-selected-card">
            <div>
              <p className="membership-selected-card__label">Selected Membership</p>
              <h2 className="membership-selected-card__title">{membershipTitle}</h2>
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
              <p>This information is required for all membership categories.</p>
            </div>
            <CommonForm value={commonData} onChange={setCommonData} />
          </section>

          {/* Membership-Specific Form Card */}
          <section className="membership-form-card">
            <div className="membership-form-card__header">
              <h2>Membership-Specific Information</h2>
              <p>Complete the specific details required for {membershipTitle}.</p>
            </div>

            <SpecificForm
              value={specificData}
              onChange={(updated: Record<string, unknown>) =>
                setSpecificData((prev) => ({ ...prev, ...updated }))
              }
            />

            {/* Submit Action */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary min-h-[3rem] px-8 py-3 text-base font-semibold rounded-xl shadow-sm w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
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
                    Submitting Application...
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
