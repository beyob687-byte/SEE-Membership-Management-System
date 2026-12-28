"use client";

import type {
  FoundingMemberFormProps,
  FoundingMemberFormData,
} from "./foundingMemberTypes";

const contributionOptions = [
  "Governance",
  "Leadership",
  "Financial support",
  "Technical expertise",
  "Institutional development",
  "Other",
];

const engagementOptions = [
  "Advisory",
  "Strategic",
  "Networking",
  "Other",
];

export default function FoundingMemberForm({
  value,
  onChange,
}: FoundingMemberFormProps) {
  // Provide default values for fields that may be missing.
  const safeValue: FoundingMemberFormData = {
    ...value,
    status: "Founding",
    applicantType: value?.applicantType ?? "Individual",
    currentPositionTitle: value?.currentPositionTitle ?? "",
    currentOrganization: value?.currentOrganization ?? "",
    foundingRelationship: value?.foundingRelationship ?? "",
    yearOfInvolvement: value?.yearOfInvolvement ?? "",
    foundingOrganization: value?.foundingOrganization ?? "",
    roleDuringEstablishment: value?.roleDuringEstablishment ?? "",
    natureOfContribution: Array.isArray(value?.natureOfContribution)
      ? value.natureOfContribution
      : [],
    keyContributions: value?.keyContributions ?? "",
    supportingEvidence: value?.supportingEvidence ?? "",
    continuedEngagementInterest: Array.isArray(
      value?.continuedEngagementInterest
    )
      ? value.continuedEngagementInterest
      : [],
  };

  const updateField = <K extends keyof FoundingMemberFormData>(
    field: K,
    fieldValue: FoundingMemberFormData[K]
  ) => {
    onChange({
      ...safeValue,
      [field]: fieldValue,
    });
  };

  const handleArrayChange = (
    field: "natureOfContribution" | "continuedEngagementInterest",
    option: string,
    checked: boolean
  ) => {
    const currentValues = safeValue[field];

    const updatedValues = checked
      ? [...currentValues, option]
      : currentValues.filter((item) => item !== option);

    updateField(field, updatedValues);
  };

  return (
    <div className="see-membership-form">
      <div className="see-form-header">
        <h3>Founding Member Information</h3>
        <p>
          Please provide information about your involvement and
          contributions to the establishment and development of SEE.
        </p>
      </div>

      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Founding Member Details
          </h4>
        </div>

        {/* Status Proposed - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="founding-status">
            Status Proposed
          </label>
          <input
            id="founding-status"
            type="text"
            value={safeValue.status}
            readOnly
          />
        </div>

        {/* Applicant Type - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="founding-applicantType">
            Applicant Type <span>*</span>
          </label>
          <select
            id="founding-applicantType"
            data-validation-field="applicantType"
            value={safeValue.applicantType}
            onChange={(e) =>
              updateField(
                "applicantType",
                e.target.value as "Individual" | "Organization"
              )
            }
          >
            <option value="Individual">Individual</option>
            <option value="Organization">Organization</option>
          </select>
        </div>

        {/* Current Position - Optional */}
        <div className="see-form-field">
          <label htmlFor="founding-position">
            Current Position / Title (Optional)
          </label>
          <input
            id="founding-position"
            type="text"
            value={safeValue.currentPositionTitle}
            onChange={(e) =>
              updateField("currentPositionTitle", e.target.value)
            }
            placeholder="Enter current professional position or title"
          />
        </div>

        {/* Current Organization - Optional */}
        <div className="see-form-field">
          <label htmlFor="founding-currentOrganization">
            Current Organization (Optional)
          </label>
          <input
            id="founding-currentOrganization"
            type="text"
            value={safeValue.currentOrganization}
            onChange={(e) =>
              updateField("currentOrganization", e.target.value)
            }
            placeholder="Enter current organization"
          />
        </div>

        {/* Founding Relationship - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="founding-relationship">
            Founding Relationship with SEE <span>*</span>
          </label>
          <input
            id="founding-relationship"
            type="text"
            data-validation-field="foundingRelationship"
            value={safeValue.foundingRelationship}
            onChange={(e) =>
              updateField("foundingRelationship", e.target.value)
            }
            placeholder="e.g. Founder, founding organization, early leader"
          />
        </div>

        {/* Year of Involvement - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="founding-year">
            Year of Involvement <span>*</span>
          </label>
          <input
            id="founding-year"
            type="text"
            data-validation-field="yearOfInvolvement"
            value={safeValue.yearOfInvolvement}
            onChange={(e) =>
              updateField("yearOfInvolvement", e.target.value)
            }
            placeholder="e.g. 2018"
          />
        </div>

        {/* Founding Organization - Conditional */}
        <div className="see-form-field">
          <label htmlFor="founding-organization">
            Founding Organization (If Applicable)
          </label>
          <input
            id="founding-organization"
            type="text"
            data-validation-field="foundingOrganization"
            value={safeValue.foundingOrganization}
            onChange={(e) =>
              updateField("foundingOrganization", e.target.value)
            }
            placeholder="Organization represented during SEE's establishment"
          />
        </div>

        {/* Role During Establishment - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="founding-role">
            Role During Establishment <span>*</span>
          </label>
          <textarea
            id="founding-role"
            data-validation-field="roleDuringEstablishment"
            value={safeValue.roleDuringEstablishment}
            onChange={(e) =>
              updateField("roleDuringEstablishment", e.target.value)
            }
            rows={3}
            placeholder="Describe your role during SEE's establishment."
          />
        </div>

        {/* Nature of Contribution - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label>
            Nature of Contribution <span>*</span>
          </label>
          <p>Select the types of contributions you made to SEE.</p>

          <div className="flex flex-col gap-2 mt-2">
            {contributionOptions.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={safeValue.natureOfContribution.includes(option)}
                  onChange={(e) =>
                    handleArrayChange(
                      "natureOfContribution",
                      option,
                      e.target.checked
                    )
                  }
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {/* Key Contributions - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="founding-keyContributions">
            Key Contributions <span>*</span>
          </label>
          <textarea
            id="founding-keyContributions"
            data-validation-field="keyContributions"
            value={safeValue.keyContributions}
            onChange={(e) =>
              updateField("keyContributions", e.target.value)
            }
            rows={4}
            placeholder="Describe your significant contributions to SEE's establishment and development."
          />
        </div>

        {/* Supporting Evidence - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="founding-supportingEvidence">
            Supporting Evidence (Optional)
          </label>
          <textarea
            id="founding-supportingEvidence"
            value={safeValue.supportingEvidence}
            onChange={(e) =>
              updateField("supportingEvidence", e.target.value)
            }
            rows={3}
            placeholder="Provide details or references to available founding records, minutes, correspondence, or evidence of contributions."
          />
        </div>

        {/* Continued Engagement - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label>
            Continued Engagement Interest <span>*</span>
          </label>
          <p>
            Select your areas of interest for continued engagement with SEE.
          </p>

          <div className="flex flex-col gap-2 mt-2">
            {engagementOptions.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={safeValue.continuedEngagementInterest.includes(
                    option
                  )}
                  onChange={(e) =>
                    handleArrayChange(
                      "continuedEngagementInterest",
                      option,
                      e.target.checked
                    )
                  }
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}