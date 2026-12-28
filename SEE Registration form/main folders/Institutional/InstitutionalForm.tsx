
"use client";

import type { InstitutionalFormProps } from "./institutionalTypes";
import {
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "../../Common form/registrationValidation";
import FileUploadField from "../../Common form/FileUploadField";

const institutionTypes = [
  "NGO / CSO",
  "Government Body",
  "Academic Institution",
  "Research or Policy Institution",
  "Development Organization",
  "Service Provider",
  "Incubator / Accelerator / Hub",
  "Foundation",
  "Corporate Ecosystem Enabler",
  "Other",
];

export default function InstitutionalForm({
  value,
  onChange,
  title = "Institutional Member Information",
  description = "Complete the details for your institution or ecosystem organization.",
}: InstitutionalFormProps) {
  const errors = useRegistrationFieldErrors();

  // Automatically classify institution by full-time staff count.
  const getInstitutionCategory = () => {
    const count = Number(value.fullTimeStaffCount);

    if (value.fullTimeStaffCount === "" || count < 1) {
      return "";
    }

    if (count <= 20) return "Small Institution";
    if (count <= 100) return "Medium Institution";

    return "Large Institution";
  };

  const institutionCategory = getInstitutionCategory();

  return (
    <div className="see-membership-form">
      {/* Header */}
      <div className="see-form-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      {/* 1. Institutional Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Institutional Information
          </h4>
        </div>

        {/* Institution Type - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="institutionType">
            Institution Type <span>*</span>
          </label>

          <select
            id="institutionType"
            name="institutionType"
            data-validation-field="institutionType"
            value={value.institutionType}
            onChange={(e) =>
              onChange({
                ...value,
                institutionType: e.target.value,
              })
            }
            aria-invalid={Boolean(errors.institutionType)}
          >
            <option value="">Select institution type</option>

            {institutionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <RegistrationFieldError
            fieldName="institutionType"
            error={errors.institutionType}
          />
        </div>

        {/* Year Established - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="yearEstablished">
            Year Established <span>*</span>
          </label>

          <input
            id="yearEstablished"
            name="yearEstablished"
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            data-validation-field="yearEstablished"
            value={value.yearEstablished}
            onChange={(e) =>
              onChange({
                ...value,
                yearEstablished:
                  e.target.value === ""
                    ? ""
                    : Number(e.target.value),
              })
            }
            placeholder="e.g. 2018"
            aria-invalid={Boolean(errors.yearEstablished)}
          />

          <RegistrationFieldError
            fieldName="yearEstablished"
            error={errors.yearEstablished}
          />
        </div>

        {/* Legal Registration Type - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="legalRegistrationType">
            Legal Registration Type <span>*</span>
          </label>

          <input
            id="legalRegistrationType"
            name="legalRegistrationType"
            type="text"
            data-validation-field="legalRegistrationType"
            value={value.legalRegistrationType}
            onChange={(e) =>
              onChange({
                ...value,
                legalRegistrationType: e.target.value,
              })
            }
            placeholder="Enter applicable legal form"
            aria-invalid={Boolean(errors.legalRegistrationType)}
          />

          <RegistrationFieldError
            fieldName="legalRegistrationType"
            error={errors.legalRegistrationType}
          />
        </div>

        {/* Government Body Established by Law */}
        <div className="see-form-field">
          <label htmlFor="governmentBodyEstablishedByLaw">
            Is this a government body established by law? *
          </label>

          <select
            id="governmentBodyEstablishedByLaw"
            value={value.governmentBodyEstablishedByLaw ? "Yes" : "No"}
            onChange={(e) =>
              onChange({
                ...value,
                governmentBodyEstablishedByLaw: e.target.value === "Yes",
              })
            }
          >
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        {/* Registration Number - Conditional */}
        <div className="see-form-field">
          <label htmlFor="registrationNumber">
            Registration Number
          </label>

          <input
            id="registrationNumber"
            name="registrationNumber"
            type="text"
            value={value.registrationNumber}
            onChange={(e) =>
              onChange({
                ...value,
                registrationNumber: e.target.value,
              })
            }
            placeholder="Enter official registration number"
          />

          <p className="text-xs text-gray-500">
            Not required for government bodies established by law.
          </p>
        </div>

        {/* Physical Address - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="physicalAddress">
            Physical Address <span>*</span>
          </label>

          <textarea
            id="physicalAddress"
            name="physicalAddress"
            data-validation-field="physicalAddress"
            value={value.physicalAddress}
            onChange={(e) =>
              onChange({
                ...value,
                physicalAddress: e.target.value,
              })
            }
            rows={2}
            placeholder="Enter sub-city, woreda, street or landmark"
            aria-invalid={Boolean(errors.physicalAddress)}
          />

          <RegistrationFieldError
            fieldName="physicalAddress"
            error={errors.physicalAddress}
          />
        </div>

        {/* Full-Time Staff Count - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="fullTimeStaffCount">
            Number of Full-Time Staff <span>*</span>
          </label>

          <input
            id="fullTimeStaffCount"
            name="fullTimeStaffCount"
            type="number"
            min="1"
            step="1"
            data-validation-field="fullTimeStaffCount"
            value={value.fullTimeStaffCount}
            onChange={(e) =>
              onChange({
                ...value,
                fullTimeStaffCount:
                  e.target.value === ""
                    ? ""
                    : Number(e.target.value),
              })
            }
            placeholder="Enter number of full-time staff"
            aria-invalid={Boolean(errors.fullTimeStaffCount)}
          />

          <RegistrationFieldError
            fieldName="fullTimeStaffCount"
            error={errors.fullTimeStaffCount}
          />
        </div>

        {/* Automatic Institution Category */}
        {institutionCategory && (
          <div className="see-form-field">
            <label>Institution Category</label>

            <div className="p-3 rounded-lg border border-gray-200 bg-[#eef6f7]">
              <p className="font-semibold text-[#164e63]">
                {institutionCategory}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Automatically classified according to the
                number of full-time staff.
              </p>
            </div>
          </div>
        )}

        {/* Annual Budget Range - Optional */}
        <div className="see-form-field">
          <label htmlFor="annualBudgetRange">
            Annual Budget Range (Optional)
          </label>

          <input
            id="annualBudgetRange"
            name="annualBudgetRange"
            type="text"
            value={value.annualBudgetRange}
            onChange={(e) =>
              onChange({
                ...value,
                annualBudgetRange: e.target.value,
              })
            }
            placeholder="Enter annual budget range"
          />
        </div>

        {/* Website - Optional */}
        <div className="see-form-field">
          <label htmlFor="website">
            Website (Optional)
          </label>

          <input
            id="website"
            name="website"
            type="url"
            value={value.website}
            onChange={(e) =>
              onChange({
                ...value,
                website: e.target.value,
              })
            }
            placeholder="https://example.org"
          />
        </div>

        {/* Institutional Profile Text */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="institutionalProfileText">
            Institutional Profile Description
          </label>

          <textarea
            id="institutionalProfileText"
            name="institutionalProfileText"
            value={value.institutionalProfileText}
            onChange={(e) =>
              onChange({
                ...value,
                institutionalProfileText: e.target.value,
              })
            }
            rows={4}
            placeholder="Provide a brief profile of your institution (optional)."
          />
        </div>

        {/* Logo - Optional */}
        <div className="see-form-field see-form-field--full">
          <FileUploadField
            id="institutionLogo"
            name="institutionLogo"
            label="Institutional Logo (Optional)"
            file={value.institutionLogo}
            onChange={(file) =>
              onChange({
                ...value,
                institutionLogo: file,
              })
            }
            error={errors.institutionLogo}
          />
        </div>
      </div>

      {/* 2. Engagement and Interests */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Engagement and Interests
          </h4>
        </div>

        {/* Main Areas of Work - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="mainAreasOfWork">
            Main Areas of Work <span>*</span>
          </label>

          <textarea
            id="mainAreasOfWork"
            name="mainAreasOfWork"
            data-validation-field="mainAreasOfWork"
            value={value.mainAreasOfWork}
            onChange={(e) =>
              onChange({
                ...value,
                mainAreasOfWork: e.target.value,
              })
            }
            rows={3}
            placeholder="Describe your institution's major operational areas."
            aria-invalid={Boolean(errors.mainAreasOfWork)}
          />

          <RegistrationFieldError
            fieldName="mainAreasOfWork"
            error={errors.mainAreasOfWork}
          />
        </div>

        {/* Geographic Coverage - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="geographicCoverage">
            Geographic Coverage <span>*</span>
          </label>

          <textarea
            id="geographicCoverage"
            name="geographicCoverage"
            data-validation-field="geographicCoverage"
            value={value.geographicCoverage}
            onChange={(e) =>
              onChange({
                ...value,
                geographicCoverage: e.target.value,
              })
            }
            rows={2}
            placeholder="Describe the areas where your institution operates."
            aria-invalid={Boolean(errors.geographicCoverage)}
          />

          <RegistrationFieldError
            fieldName="geographicCoverage"
            error={errors.geographicCoverage}
          />
        </div>

        {/* Relevant Experience - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="relevantExperience">
            Relevant Experience (Optional)
          </label>

          <textarea
            id="relevantExperience"
            name="relevantExperience"
            value={value.relevantExperience}
            onChange={(e) =>
              onChange({
                ...value,
                relevantExperience: e.target.value,
              })
            }
            rows={3}
            placeholder="Describe experience supporting social enterprises or entrepreneurship."
          />
        </div>

        {/* Areas of Collaboration - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="areasOfCollaboration">
            Areas of Collaboration <span>*</span>
          </label>

          <textarea
            id="areasOfCollaboration"
            name="areasOfCollaboration"
            data-validation-field="areasOfCollaboration"
            value={value.areasOfCollaboration}
            onChange={(e) =>
              onChange({
                ...value,
                areasOfCollaboration: e.target.value,
              })
            }
            rows={3}
            placeholder="Describe areas such as training, mentorship, research, market access, advocacy or other collaboration."
            aria-invalid={Boolean(errors.areasOfCollaboration)}
          />

          <RegistrationFieldError
            fieldName="areasOfCollaboration"
            error={errors.areasOfCollaboration}
          />
        </div>

        {/* Expected Contribution - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="expectedContribution">
            Expected Contribution <span>*</span>
          </label>

          <textarea
            id="expectedContribution"
            name="expectedContribution"
            data-validation-field="expectedContribution"
            value={value.expectedContribution}
            onChange={(e) =>
              onChange({
                ...value,
                expectedContribution: e.target.value,
              })
            }
            rows={3}
            placeholder="Describe your institution's potential contribution to SEE and its members."
            aria-invalid={Boolean(errors.expectedContribution)}
          />

          <RegistrationFieldError
            fieldName="expectedContribution"
            error={errors.expectedContribution}
          />
        </div>

        {/* Partnership Interests - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="partnershipInterests">
            Partnership Interests (Optional)
          </label>

          <textarea
            id="partnershipInterests"
            name="partnershipInterests"
            value={value.partnershipInterests}
            onChange={(e) =>
              onChange({
                ...value,
                partnershipInterests: e.target.value,
              })
            }
            rows={3}
            placeholder="Describe potential programme or strategic collaboration interests."
          />
        </div>

        {/* Previous Engagement with SEE - Optional */}
        <div className="see-form-field">
          <label htmlFor="previousEngagement">
            Previous Engagement with SEE (Optional)
          </label>

          <select
            id="previousEngagement"
            name="previousEngagement"
            value={value.previousEngagement}
            onChange={(e) =>
              onChange({
                ...value,
                previousEngagement: e.target.value as "" | "Yes" | "No",
              })
            }
          >
            <option value="">Select an option</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>

      {/* 3. Authorized Representative */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Authorized Representative
          </h4>

          <p className="text-sm text-gray-600">
            Provide the details of the institution's authorized representative.
          </p>
        </div>

        {/* Representative Full Name - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="contactPersonName">
            Representative's Full Name <span>*</span>
          </label>

          <input
            id="contactPersonName"
            name="contactPersonName"
            type="text"
            data-validation-field="contactPersonName"
            value={value.contactPersonName}
            onChange={(e) =>
              onChange({
                ...value,
                contactPersonName: e.target.value,
              })
            }
            placeholder="Enter representative's full name"
            aria-invalid={Boolean(errors.contactPersonName)}
          />

          <RegistrationFieldError
            fieldName="contactPersonName"
            error={errors.contactPersonName}
          />
        </div>

        {/* Position / Title - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="contactPersonPosition">
            Position / Title <span>*</span>
          </label>

          <input
            id="contactPersonPosition"
            name="contactPersonPosition"
            type="text"
            data-validation-field="contactPersonPosition"
            value={value.contactPersonPosition}
            onChange={(e) =>
              onChange({
                ...value,
                contactPersonPosition: e.target.value,
              })
            }
            placeholder="e.g. Executive Director"
            aria-invalid={Boolean(errors.contactPersonPosition)}
          />

          <RegistrationFieldError
            fieldName="contactPersonPosition"
            error={errors.contactPersonPosition}
          />
        </div>

        {/* Representative Email - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="representativeEmail">
            Email Address <span>*</span>
          </label>

          <input
            id="representativeEmail"
            name="representativeEmail"
            type="email"
            data-validation-field="representativeEmail"
            value={value.representativeEmail}
            onChange={(e) =>
              onChange({
                ...value,
                representativeEmail: e.target.value,
              })
            }
            placeholder="Enter representative's email"
            aria-invalid={Boolean(errors.representativeEmail)}
          />

          <RegistrationFieldError
            fieldName="representativeEmail"
            error={errors.representativeEmail}
          />
        </div>

        {/* Representative Phone - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="representativePhone">
            Phone Number <span>*</span>
          </label>

          <input
            id="representativePhone"
            name="representativePhone"
            type="tel"
            data-validation-field="representativePhone"
            value={value.representativePhone}
            onChange={(e) =>
              onChange({
                ...value,
                representativePhone: e.target.value,
              })
            }
            placeholder="Enter representative's phone number"
            aria-invalid={Boolean(errors.representativePhone)}
          />

          <RegistrationFieldError
            fieldName="representativePhone"
            error={errors.representativePhone}
          />
        </div>

        {/* Is Representative the Legal Head? */}
        <div className="see-form-field">
          <label htmlFor="representativeIsLegalHead">
            Is the representative the institution's legal head? *
          </label>

          <select
            id="representativeIsLegalHead"
            value={value.representativeIsLegalHead ? "Yes" : "No"}
            onChange={(e) =>
              onChange({
                ...value,
                representativeIsLegalHead: e.target.value === "Yes",
              })
            }
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {/* Alternative Contact - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="alternativeContact">
            Alternative Contact (Optional)
          </label>

          <input
            id="alternativeContact"
            name="alternativeContact"
            type="text"
            value={value.alternativeContact}
            onChange={(e) =>
              onChange({
                ...value,
                alternativeContact: e.target.value,
              })
            }
            placeholder="Enter alternate representative's name and contact details"
          />
        </div>
      </div>

      {/* 4. Supporting Documents */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Supporting Documents
          </h4>

          <p className="text-sm text-gray-600">
            Upload the supporting documents required for institutional registration.
          </p>
        </div>

        {/* Certificate of Registration - Where Applicable */}
        <div className="see-form-field see-form-field--full">
          <FileUploadField
            id="registrationCertificate"
            name="registrationCertificate"
            label="Certificate of Registration (Where Applicable)"
            file={value.registrationCertificate}
            onChange={(file) =>
              onChange({
                ...value,
                registrationCertificate: file,
              })
            }
            error={errors.registrationCertificate}
          />
        </div>

        {/* Institutional Profile - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <FileUploadField
            id="institutionalProfile"
            name="institutionalProfile"
            label="Institutional Profile *"
            file={value.institutionalProfile}
            onChange={(file) =>
              onChange({
                ...value,
                institutionalProfile: file,
              })
            }
            error={errors.institutionalProfile}
          />
        </div>

        {/* Authorization Letter - Conditional */}
        <div className="see-form-field see-form-field--full">
          <FileUploadField
            id="authorizationLetter"
            name="authorizationLetter"
            label="Authorization Letter (If Representative Is Not the Institution's Legal Head)"
            file={value.authorizationLetter}
            onChange={(file) =>
              onChange({
                ...value,
                authorizationLetter: file,
              })
            }
            error={errors.authorizationLetter}
          />
        </div>
      </div>
    </div>
  );
}
