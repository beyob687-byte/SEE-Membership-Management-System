"use client";

import type { FoundingMemberFormProps } from "./foundingMemberTypes";

export default function FoundingMemberForm({
  value,
  onChange,
}: FoundingMemberFormProps) {
  const updateField = (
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
        <h3>Founding Member Information</h3>
        <p>
          Please provide information regarding your historical involvement in the founding of SEE.
        </p>
      </div>

      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Founding Record</h4>
        </div>

        {/* Organization Name */}
        <div className="see-form-field">
          <label htmlFor="founding-orgName">
            Founding Organization Name
          </label>
          <input
            id="founding-orgName"
            type="text"
            data-validation-field="organizationName"
            value={value.organizationName}
            onChange={(e) => updateField("organizationName", e.target.value)}
            placeholder="e.g. Social Enterprise Ethiopia Founder Org"
          />
        </div>

        {/* Founding Status */}
        <div className="see-form-field">
          <label htmlFor="founding-status">
            Founding Status / Designation
          </label>
          <input
            id="founding-status"
            type="text"
            data-validation-field="foundingStatus"
            value={value.foundingStatus}
            onChange={(e) => updateField("foundingStatus", e.target.value)}
            placeholder="e.g. Initial Steering Committee"
          />
        </div>

        {/* Year Joined Inception Team */}
        <div className="see-form-field">
          <label htmlFor="founding-year">
            Year Joined Inception Team
          </label>
          <input
            id="founding-year"
            type="text"
            data-validation-field="yearJoinedInceptionTeam"
            value={value.yearJoinedInceptionTeam}
            onChange={(e) =>
              updateField("yearJoinedInceptionTeam", e.target.value)
            }
            placeholder="e.g. 2018"
          />
        </div>

        {/* Executive Position or Board Role */}
        <div className="see-form-field">
          <label htmlFor="founding-boardRole">
            Executive or Board Role Held
          </label>
          <input
            id="founding-boardRole"
            type="text"
            data-validation-field="executivePositionOrBoardRole"
            value={value.executivePositionOrBoardRole}
            onChange={(e) =>
              updateField("executivePositionOrBoardRole", e.target.value)
            }
            placeholder="e.g. Founding Board Member"
          />
        </div>

        {/* Historical Governance Role */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="founding-govRole">
            Historical Governance Contribution
          </label>
          <textarea
            id="founding-govRole"
            data-validation-field="historicalGovernanceRole"
            value={value.historicalGovernanceRole}
            onChange={(e) =>
              updateField("historicalGovernanceRole", e.target.value)
            }
            rows={3}
            placeholder="Summary of your role during the conceptualization and governance of SEE."
          />
        </div>

        {/* Strategic Track Record */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="founding-trackRecord">
            Strategic Track Record & Support
          </label>
          <textarea
            id="founding-trackRecord"
            data-validation-field="strategicTrackRecord"
            value={value.strategicTrackRecord}
            onChange={(e) =>
              updateField("strategicTrackRecord", e.target.value)
            }
            rows={3}
            placeholder="Key milestones or institutional support provided to the association."
          />
        </div>
      </div>
    </div>
  );
}
