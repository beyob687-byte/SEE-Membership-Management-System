"use client";

import type { HonoraryMemberFormProps } from "./honoraryMemberTypes";

export default function HonoraryMemberForm({
  value,
  onChange,
}: HonoraryMemberFormProps) {
  const handleChange = (
    field: keyof typeof value,
    fieldValue: string
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  return (
    <div className="see-membership-form">
      <div className="see-form-header">
        <h3>Honorary Member Recognition</h3>
        <p>
          This section collects information about the nominee and their distinguished contributions to Social Enterprise Ethiopia.
        </p>
      </div>

      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Nominee Information</h4>
        </div>

        {/* Nominee Name */}
        <div className="see-form-field">
          <label htmlFor="honorary-nomineeName">
            Nominee Full Name
          </label>
          <input
            id="honorary-nomineeName"
            type="text"
            data-validation-field="nomineeName"
            value={value.nomineeName}
            onChange={(e) =>
              handleChange("nomineeName", e.target.value)
            }
            placeholder="Enter nominee full name"
          />
        </div>

        {/* Organization */}
        <div className="see-form-field">
          <label htmlFor="honorary-organization">
            Affiliated Organization
          </label>
          <input
            id="honorary-organization"
            type="text"
            data-validation-field="organization"
            value={value.organization}
            onChange={(e) =>
              handleChange("organization", e.target.value)
            }
            placeholder="Nominee organization or affiliation"
          />
        </div>

        {/* Recognition Reason */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="honorary-reason">
            Reason for Honorary Nomination
          </label>
          <textarea
            id="honorary-reason"
            data-validation-field="recognitionReason"
            value={value.recognitionReason}
            onChange={(e) =>
              handleChange("recognitionReason", e.target.value)
            }
            rows={3}
            placeholder="Explain why this individual or entity is being nominated for honorary membership."
          />
        </div>

        {/* Contribution to SEE */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="honorary-contribution">
            Significant Contributions to the Sector / SEE
          </label>
          <textarea
            id="honorary-contribution"
            data-validation-field="contributionToSEE"
            value={value.contributionToSEE}
            onChange={(e) =>
              handleChange("contributionToSEE", e.target.value)
            }
            rows={3}
            placeholder="Key achievements, policy advancements, or sector support provided."
          />
        </div>
      </div>
    </div>
  );
}
