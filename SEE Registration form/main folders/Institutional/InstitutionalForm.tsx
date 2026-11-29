"use client";

import type { InstitutionalFormProps } from "./institutionalTypes";
import {
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "../../Common form/registrationValidation";
import FileUploadField from "../../Common form/FileUploadField";

const institutionTypes = [
  "CSO",
  "NGO",
  "University",
  "Research Institute",
  "Development Agency",
  "Other",
];

const collaborationOptions = [
  "Social Enterprise Partnerships",
  "Community Programs",
  "Policy Advocacy",
  "Grant-Funded Initiatives",
  "B2B Procurement",
  "Supplier Partnerships",
  "Research",
  "Training",
  "Mentorship",
  "Funding Support",
];

const supportProgramOptions = [
  "Incubation",
  "Mentorship",
  "Research",
  "Training",
  "Funding",
  "Business Development",
  "Technical Support",
];

export default function InstitutionalForm({
  value,
  onChange,
  title = "Institutional Member Information",
  description = "Complete the details for your institution or ecosystem organization.",
}: InstitutionalFormProps) {
  const errors = useRegistrationFieldErrors();

  const handleCheckboxToggle = (
    field: "collaborationAreas" | "supportPrograms",
    item: string
  ) => {
    const list = value[field] || [];
    const updated = list.includes(item)
      ? list.filter((i) => i !== item)
      : [...list, item];
    onChange({ ...value, [field]: updated });
  };

  return (
    <div className="see-membership-form">
      {/* Header */}
      <div className="see-form-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      {/* Institutional Profile */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Institution Profile</h4>
        </div>

        {/* Institution Name */}
        <div className="see-form-field">
          <label htmlFor="institutionName" className="flex items-center">
            <span>Institution Name</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="institutionName"
            name="institutionName"
            type="text"
            data-validation-field="institutionName"
            value={value.institutionName}
            onChange={(e) =>
              onChange({ ...value, institutionName: e.target.value })
            }
            placeholder="e.g. Ethiopian Development Foundation"
            aria-invalid={Boolean(errors.institutionName)}
            aria-describedby={
              errors.institutionName ? "error-institutionName" : undefined
            }
          />
          <RegistrationFieldError
            fieldName="institutionName"
            error={errors.institutionName}
          />
        </div>

        {/* Institution Type */}
        <div className="see-form-field">
          <label htmlFor="institutionType" className="flex items-center">
            <span>Institution Type</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <select
            id="institutionType"
            name="institutionType"
            data-validation-field="institutionType"
            value={value.institutionType}
            onChange={(e) =>
              onChange({ ...value, institutionType: e.target.value })
            }
            aria-invalid={Boolean(errors.institutionType)}
            aria-describedby={
              errors.institutionType ? "error-institutionType" : undefined
            }
          >
            <option value="">Select institution type</option>
            {institutionTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <RegistrationFieldError
            fieldName="institutionType"
            error={errors.institutionType}
          />
        </div>

        {/* Registration Type */}
        <div className="see-form-field">
          <label htmlFor="registrationType" className="flex items-center">
            <span>Registration Authority / Type</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="registrationType"
            name="registrationType"
            type="text"
            data-validation-field="registrationType"
            value={value.registrationType}
            onChange={(e) =>
              onChange({ ...value, registrationType: e.target.value })
            }
            placeholder="e.g. ACSO Registered CSO or Ministry of Trade"
            aria-invalid={Boolean(errors.registrationType)}
            aria-describedby={
              errors.registrationType ? "error-registrationType" : undefined
            }
          />
          <RegistrationFieldError
            fieldName="registrationType"
            error={errors.registrationType}
          />
        </div>

        {/* Sector */}
        <div className="see-form-field">
          <label htmlFor="inst-sector" className="flex items-center">
            <span>Primary Focus Sector</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="inst-sector"
            name="sector"
            type="text"
            data-validation-field="sector"
            value={value.sector}
            onChange={(e) => onChange({ ...value, sector: e.target.value })}
            placeholder="e.g. Education, Health, Economic Empowerment"
            aria-invalid={Boolean(errors.sector)}
            aria-describedby={errors.sector ? "error-sector" : undefined}
          />
          <RegistrationFieldError fieldName="sector" error={errors.sector} />
        </div>

        {/* Year Established */}
        <div className="see-form-field">
          <label htmlFor="inst-yearEstablished">Year Established</label>
          <input
            id="inst-yearEstablished"
            name="yearEstablished"
            type="number"
            data-validation-field="yearEstablished"
            value={value.yearEstablished}
            onChange={(e) =>
              onChange({
                ...value,
                yearEstablished:
                  e.target.value === "" ? "" : Number(e.target.value),
              })
            }
            placeholder="e.g. 2018"
            min="1900"
            max={new Date().getFullYear()}
          />
        </div>

        {/* Address */}
        <div className="see-form-field">
          <label htmlFor="inst-address" className="flex items-center">
            <span>Address</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="inst-address"
            name="address"
            type="text"
            data-validation-field="address"
            value={value.address}
            onChange={(e) => onChange({ ...value, address: e.target.value })}
            placeholder="e.g. Kirkos Sub-city, Addis Ababa"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "error-address" : undefined}
          />
          <RegistrationFieldError fieldName="address" error={errors.address} />
        </div>

        {/* Website */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="inst-website">Website</label>
          <input
            id="inst-website"
            name="website"
            type="url"
            data-validation-field="website"
            value={value.website}
            onChange={(e) => onChange({ ...value, website: e.target.value })}
            placeholder="https://example.org"
          />
        </div>
      </div>

      {/* Contact Person Details */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Contact Person</h4>
        </div>

        <div className="see-form-field">
          <label htmlFor="inst-contactPersonName" className="flex items-center">
            <span>Contact Person Full Name</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="inst-contactPersonName"
            name="contactPersonName"
            type="text"
            data-validation-field="contactPersonName"
            value={value.contactPersonName}
            onChange={(e) =>
              onChange({ ...value, contactPersonName: e.target.value })
            }
            placeholder="e.g. Sara Haile"
            aria-invalid={Boolean(errors.contactPersonName)}
            aria-describedby={
              errors.contactPersonName ? "error-contactPersonName" : undefined
            }
          />
          <RegistrationFieldError
            fieldName="contactPersonName"
            error={errors.contactPersonName}
          />
        </div>

        <div className="see-form-field">
          <label htmlFor="inst-contactPersonPosition" className="flex items-center">
            <span>Contact Person Position</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="inst-contactPersonPosition"
            name="contactPersonPosition"
            type="text"
            data-validation-field="contactPersonPosition"
            value={value.contactPersonPosition}
            onChange={(e) =>
              onChange({ ...value, contactPersonPosition: e.target.value })
            }
            placeholder="e.g. Executive Director"
            aria-invalid={Boolean(errors.contactPersonPosition)}
            aria-describedby={
              errors.contactPersonPosition
                ? "error-contactPersonPosition"
                : undefined
            }
          />
          <RegistrationFieldError
            fieldName="contactPersonPosition"
            error={errors.contactPersonPosition}
          />
        </div>
      </div>

      {/* Engagement & Programs */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Programs & Collaboration</h4>
        </div>

        <div className="see-form-field see-form-field--full">
          <label htmlFor="thematicFocusAreas">Thematic Focus Areas</label>
          <input
            id="thematicFocusAreas"
            name="thematicFocusAreas"
            type="text"
            data-validation-field="thematicFocusAreas"
            value={value.thematicFocusAreas}
            onChange={(e) =>
              onChange({ ...value, thematicFocusAreas: e.target.value })
            }
            placeholder="e.g. Youth employment, women empowerment, renewable energy"
          />
        </div>

        <div className="see-form-field see-form-field--full">
          <label htmlFor="beneficiaryGroups">Beneficiary Groups</label>
          <input
            id="beneficiaryGroups"
            name="beneficiaryGroups"
            type="text"
            data-validation-field="beneficiaryGroups"
            value={value.beneficiaryGroups}
            onChange={(e) =>
              onChange({ ...value, beneficiaryGroups: e.target.value })
            }
            placeholder="e.g. Vulnerable communities, university graduates"
          />
        </div>

        {/* Collaboration Areas */}
        <div className="see-form-field--full mt-2">
          <label className="font-semibold text-gray-900 mb-2 block">
            Areas of Collaboration
          </label>
          <div className="see-form-grid--2 gap-2.5">
            {collaborationOptions.map((opt) => {
              const isChecked = value.collaborationAreas.includes(opt);
              return (
                <label
                  key={opt}
                  className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 hover:border-[#007a6e]/30 cursor-pointer text-xs sm:text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() =>
                      handleCheckboxToggle("collaborationAreas", opt)
                    }
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Support Programs */}
        <div className="see-form-field--full mt-2">
          <label className="font-semibold text-gray-900 mb-2 block">
            Support Programs Provided
          </label>
          <div className="see-form-grid--2 gap-2.5">
            {supportProgramOptions.map((prog) => {
              const isChecked = value.supportPrograms.includes(prog);
              return (
                <label
                  key={prog}
                  className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 hover:border-[#007a6e]/30 cursor-pointer text-xs sm:text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() =>
                      handleCheckboxToggle("supportPrograms", prog)
                    }
                  />
                  <span>{prog}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Supporting Documents */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Institutional Documents</h4>
        </div>

        <div className="see-form-field">
          <FileUploadField
            id="registrationDocument"
            name="registrationDocument"
            label="Registration Document / Certificate"
            file={value.registrationDocument}
            onChange={(file) =>
              onChange({ ...value, registrationDocument: file })
            }
            error={errors.registrationDocument}
          />
        </div>

        <div className="see-form-field">
          <FileUploadField
            id="inst-tinDocument"
            name="tinDocument"
            label="Tax Identification Number (TIN) Document"
            file={value.tinDocument}
            onChange={(file) => onChange({ ...value, tinDocument: file })}
            error={errors.tinDocument}
          />
        </div>
      </div>
    </div>
  );
}
