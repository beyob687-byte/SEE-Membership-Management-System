"use client";

import type {
  HonoraryMemberFormProps,
  HonoraryMemberFormData,
} from "./honoraryMemberTypes";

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

export default function HonoraryMemberForm({
  value,
  onChange,
}: HonoraryMemberFormProps) {
  const updateField = <K extends keyof HonoraryMemberFormData>(
    field: K,
    fieldValue: HonoraryMemberFormData[K]
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const handleArrayChange = (
    field: "natureOfContribution" | "continuedEngagementInterest",
    option: string,
    checked: boolean
  ) => {
    const currentValues = value[field];

    const updatedValues = checked
      ? [...currentValues, option]
      : currentValues.filter((item) => item !== option);

    updateField(field, updatedValues);
  };

  return (
    <div className="see-membership-form">
      <div className="see-form-header">
        <h3>Honorary Member Information</h3>
        <p>
          Please provide information about the applicant's relationship
          with SEE and their significant contributions to its establishment
          and development.
        </p>
      </div>

      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Honorary Member Details
          </h4>
        </div>

        {/* Status Proposed - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="honorary-status">
            Status Proposed
          </label>
          <input
            id="honorary-status"
            type="text"
            value="Honorary"
            readOnly
          />
        </div>

        {/* Applicant Type - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="honorary-applicantType">
            Applicant Type <span>*</span>
          </label>
          <select
            id="honorary-applicantType"
            data-validation-field="applicantType"
            value={value.applicantType}
            onChange={(e) =>
              updateField(
                "applicantType",
                e.target.value as "Individual" | "Organization"
              )
            }
          >
            <option value="">Select applicant type</option>
            <option value="Individual">Individual</option>
            <option value="Organization">Organization</option>
          </select>
        </div>

        {/* Current Position - Optional */}
        <div className="see-form-field">
          <label htmlFor="honorary-position">
            Current Position / Title (Optional)
          </label>
          <input
            id="honorary-position"
            type="text"
            value={value.currentPositionTitle}
            onChange={(e) =>
              updateField("currentPositionTitle", e.target.value)
            }
            placeholder="Enter current professional position or title"
          />
        </div>

        {/* Current Organization - Optional */}
        <div className="see-form-field">
          <label htmlFor="honorary-currentOrganization">
            Current Organization (Optional)
          </label>
          <input
            id="honorary-currentOrganization"
            type="text"
            value={value.currentOrganization}
            onChange={(e) =>
              updateField("currentOrganization", e.target.value)
            }
            placeholder="Enter current organization"
          />
        </div>

        {/* Founding Relationship - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="honorary-relationship">
            Founding Relationship with SEE <span>*</span>
          </label>
          <input
            id="honorary-relationship"
            type="text"
            data-validation-field="foundingRelationship"
            value={value.foundingRelationship}
            onChange={(e) =>
              updateField("foundingRelationship", e.target.value)
            }
            placeholder="Describe the applicant's relationship with SEE"
          />
        </div>

        {/* Year of Involvement - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="honorary-year">
            Year of Involvement <span>*</span>
          </label>
          <input
            id="honorary-year"
            type="text"
            data-validation-field="yearOfInvolvement"
            value={value.yearOfInvolvement}
            onChange={(e) =>
              updateField("yearOfInvolvement", e.target.value)
            }
            placeholder="e.g. 2018"
          />
        </div>

        {/* Founding Organization - Conditional */}
        <div className="see-form-field">
          <label htmlFor="honorary-organization">
            Founding Organization (If Applicable)
          </label>
          <input
            id="honorary-organization"
            type="text"
            data-validation-field="foundingOrganization"
            value={value.foundingOrganization}
            onChange={(e) =>
              updateField("foundingOrganization", e.target.value)
            }
            placeholder="Organization represented during SEE's establishment"
          />
        </div>

        {/* Role During Establishment - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="honorary-role">
            Role During Establishment <span>*</span>
          </label>
          <textarea
            id="honorary-role"
            data-validation-field="roleDuringEstablishment"
            value={value.roleDuringEstablishment}
            onChange={(e) =>
              updateField("roleDuringEstablishment", e.target.value)
            }
            rows={3}
            placeholder="Describe the applicant's role during SEE's establishment."
          />
        </div>

        {/* Nature of Contribution - Mandatory */}
        <div className="see-form-field see-form-field--full">
          <label>
            Nature of Contribution <span>*</span>
          </label>
          <p>
            Select the types of contributions made to SEE.
          </p>

          <div className="flex flex-col gap-2 mt-2">
            {contributionOptions.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={value.natureOfContribution.includes(option)}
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
          <label htmlFor="honorary-keyContributions">
            Key Contributions <span>*</span>
          </label>
          <textarea
            id="honorary-keyContributions"
            data-validation-field="keyContributions"
            value={value.keyContributions}
            onChange={(e) =>
              updateField("keyContributions", e.target.value)
            }
            rows={4}
            placeholder="Describe the applicant's significant contributions to SEE's establishment and development."
          />
        </div>

        {/* Supporting Evidence - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="honorary-supportingEvidence">
            Supporting Evidence (Optional)
          </label>
          <textarea
            id="honorary-supportingEvidence"
            value={value.supportingEvidence}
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
            Select the areas of interest for continued engagement with SEE.
          </p>

          <div className="flex flex-col gap-2 mt-2">
            {engagementOptions.map((option) => (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={value.continuedEngagementInterest.includes(option)}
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