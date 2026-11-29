"use client";

import type { EnterpriseFormProps } from "./enterpriseTypes";
import {
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "../../Common form/registrationValidation";
import FileUploadField from "../../Common form/FileUploadField";

const legalStatusOptions = [
  "PLC",
  "Sole Proprietorship",
  "Cooperative",
  "CSO",
];

const socialEnterpriseCharacteristics = [
  {
    id: "mission",
    title: "Social or Environmental Mission",
    description:
      "The enterprise primarily exists to solve a social or environmental problem.",
  },
  {
    id: "market",
    title: "Market-Based Revenue Model",
    description:
      "The enterprise earns revenue by selling products or services.",
  },
  {
    id: "reinvestment",
    title: "Profit Reinvestment",
    description:
      "The enterprise reinvests a significant portion of its profit into its mission.",
  },
  {
    id: "governance",
    title: "Transparent Governance",
    description:
      "The enterprise follows transparent and ethical management practices.",
  },
];

export default function EnterpriseForm({
  value,
  onChange,
  title = "Enterprise Information",
  description = "Complete the details about your enterprise.",
}: EnterpriseFormProps) {
  const errors = useRegistrationFieldErrors();

  const handleCharacteristicToggle = (id: string) => {
    const current = value.socialEnterpriseCharacteristics || [];
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    onChange({ ...value, socialEnterpriseCharacteristics: updated });
  };

  return (
    <div className="see-membership-form">
      {/* Section Header */}
      <div className="see-form-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      {/* Enterprise Profile Group */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Enterprise Profile</h4>
        </div>

        {/* Company Name */}
        <div className="see-form-field">
          <label htmlFor="companyName" className="flex items-center">
            <span>Company / Enterprise Name</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            data-validation-field="companyName"
            value={value.companyName}
            onChange={(e) => onChange({ ...value, companyName: e.target.value })}
            placeholder="e.g. Green Innovations Ethiopia"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? "error-companyName" : undefined}
          />
          <RegistrationFieldError fieldName="companyName" error={errors.companyName} />
        </div>

        {/* Establishment Year */}
        <div className="see-form-field">
          <label htmlFor="yearEstablished" className="flex items-center">
            <span>Year of Establishment</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="yearEstablished"
            name="yearEstablished"
            type="number"
            data-validation-field="yearEstablished"
            value={value.yearEstablished}
            onChange={(e) =>
              onChange({
                ...value,
                yearEstablished: e.target.value === "" ? "" : Number(e.target.value),
              })
            }
            placeholder="e.g. 2022"
            min="1900"
            max={new Date().getFullYear()}
            aria-invalid={Boolean(errors.yearEstablished)}
            aria-describedby={errors.yearEstablished ? "error-yearEstablished" : undefined}
          />
          <RegistrationFieldError
            fieldName="yearEstablished"
            error={errors.yearEstablished}
          />
        </div>

        {/* Legal Status */}
        <div className="see-form-field">
          <label htmlFor="legalStatus" className="flex items-center">
            <span>Legal Status</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <select
            id="legalStatus"
            name="legalStatus"
            data-validation-field="legalStatus"
            value={value.legalStatus}
            onChange={(e) => onChange({ ...value, legalStatus: e.target.value })}
            aria-invalid={Boolean(errors.legalStatus)}
            aria-describedby={errors.legalStatus ? "error-legalStatus" : undefined}
          >
            <option value="">Select legal status</option>
            {legalStatusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <RegistrationFieldError fieldName="legalStatus" error={errors.legalStatus} />
        </div>

        {/* Sector */}
        <div className="see-form-field">
          <label htmlFor="sector" className="flex items-center">
            <span>Operating Sector</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="sector"
            name="sector"
            type="text"
            data-validation-field="sector"
            value={value.sector}
            onChange={(e) => onChange({ ...value, sector: e.target.value })}
            placeholder="e.g. Agriculture, Healthcare, Renewable Energy"
            aria-invalid={Boolean(errors.sector)}
            aria-describedby={errors.sector ? "error-sector" : undefined}
          />
          <RegistrationFieldError fieldName="sector" error={errors.sector} />
        </div>

        {/* Address */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="address" className="flex items-center">
            <span>Physical Address (City, Sub-city, Woreda)</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="address"
            name="address"
            type="text"
            data-validation-field="address"
            value={value.address}
            onChange={(e) => onChange({ ...value, address: e.target.value })}
            placeholder="e.g. Addis Ababa, Bole Sub-city, Woreda 03"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "error-address" : undefined}
          />
          <RegistrationFieldError fieldName="address" error={errors.address} />
        </div>

        {/* Website or Social Links */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="websiteOrSocialLinks">Website or Social Media Links</label>
          <input
            id="websiteOrSocialLinks"
            name="websiteOrSocialLinks"
            type="text"
            data-validation-field="websiteOrSocialLinks"
            value={value.websiteOrSocialLinks}
            onChange={(e) =>
              onChange({ ...value, websiteOrSocialLinks: e.target.value })
            }
            placeholder="e.g. https://myenterprise.et or @enterprise_et"
          />
        </div>
      </div>

      {/* Contact Person Details */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Key Contact Person</h4>
        </div>

        {/* Contact Person Name */}
        <div className="see-form-field">
          <label htmlFor="contactPersonName" className="flex items-center">
            <span>Contact Person Full Name</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="contactPersonName"
            name="contactPersonName"
            type="text"
            data-validation-field="contactPersonName"
            value={value.contactPersonName}
            onChange={(e) =>
              onChange({ ...value, contactPersonName: e.target.value })
            }
            placeholder="e.g. Abebe Kebede"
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

        {/* Contact Person Position */}
        <div className="see-form-field">
          <label htmlFor="contactPersonPosition" className="flex items-center">
            <span>Position / Title</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="contactPersonPosition"
            name="contactPersonPosition"
            type="text"
            data-validation-field="contactPersonPosition"
            value={value.contactPersonPosition}
            onChange={(e) =>
              onChange({ ...value, contactPersonPosition: e.target.value })
            }
            placeholder="e.g. Founder & Managing Director"
            aria-invalid={Boolean(errors.contactPersonPosition)}
            aria-describedby={
              errors.contactPersonPosition ? "error-contactPersonPosition" : undefined
            }
          />
          <RegistrationFieldError
            fieldName="contactPersonPosition"
            error={errors.contactPersonPosition}
          />
        </div>
      </div>

      {/* Social Impact & Problem Addressed */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Social & Environmental Impact</h4>
        </div>

        {/* Social Problem Addressed */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="socialEnvironmentalProblem" className="flex items-center">
            <span>Social or Environmental Problem Addressed</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <textarea
            id="socialEnvironmentalProblem"
            name="socialEnvironmentalProblem"
            data-validation-field="socialEnvironmentalProblem"
            value={value.socialEnvironmentalProblem}
            onChange={(e) =>
              onChange({
                ...value,
                socialEnvironmentalProblem: e.target.value,
              })
            }
            placeholder="Describe the specific problem your enterprise aims to solve and how your solution creates measurable impact."
            rows={4}
            aria-invalid={Boolean(errors.socialEnvironmentalProblem)}
            aria-describedby={
              errors.socialEnvironmentalProblem
                ? "error-socialEnvironmentalProblem"
                : undefined
            }
          />
          <RegistrationFieldError
            fieldName="socialEnvironmentalProblem"
            error={errors.socialEnvironmentalProblem}
          />
        </div>

        {/* Target Beneficiaries */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="targetBeneficiaries" className="flex items-center">
            <span>Target Beneficiaries</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="targetBeneficiaries"
            name="targetBeneficiaries"
            type="text"
            data-validation-field="targetBeneficiaries"
            value={value.targetBeneficiaries}
            onChange={(e) =>
              onChange({ ...value, targetBeneficiaries: e.target.value })
            }
            placeholder="e.g. Smallholder farmers, youth, low-income women"
            aria-invalid={Boolean(errors.targetBeneficiaries)}
            aria-describedby={
              errors.targetBeneficiaries ? "error-targetBeneficiaries" : undefined
            }
          />
          <RegistrationFieldError
            fieldName="targetBeneficiaries"
            error={errors.targetBeneficiaries}
          />
        </div>

        {/* Profit Reinvestment Checkbox */}
        <div className="see-form-field--full">
          <label
            htmlFor="profitReinvestment"
            className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-gray-50/50 hover:bg-[#007a6e]/5 hover:border-[#007a6e]/40 transition-colors cursor-pointer"
          >
            <input
              id="profitReinvestment"
              name="profitReinvestment"
              type="checkbox"
              checked={value.profitReinvestment}
              onChange={(e) =>
                onChange({ ...value, profitReinvestment: e.target.checked })
              }
              className="mt-0.5"
            />
            <div className="text-sm">
              <span className="font-semibold text-gray-900">
                Profit Reinvestment Commitment
              </span>
              <p className="text-gray-500 text-xs mt-0.5">
                Our enterprise reinvests a substantial portion of our profits into our
                social/environmental mission.
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Social Enterprise Self-Assessment */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Social Enterprise Characteristics
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            Select the characteristics that describe your enterprise model:
          </p>
        </div>

        <div className="see-form-choice-list see-form-field--full">
          {socialEnterpriseCharacteristics.map((char) => {
            const isChecked = value.socialEnterpriseCharacteristics.includes(
              char.id
            );
            return (
              <label
                key={char.id}
                htmlFor={`char-${char.id}`}
                className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-white hover:bg-[#007a6e]/5 hover:border-[#007a6e]/40 transition-colors cursor-pointer"
              >
                <input
                  id={`char-${char.id}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCharacteristicToggle(char.id)}
                  className="mt-0.5"
                />
                <div className="text-sm">
                  <span className="font-semibold text-gray-900">{char.title}</span>
                  <p className="text-gray-500 text-xs mt-0.5">{char.description}</p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Document Uploads */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Supporting Documents</h4>
          <p className="text-sm text-gray-500 mt-1">
            Upload clear copies of your registration and tax identification documents.
          </p>
        </div>

        {/* Commercial Registration */}
        <div className="see-form-field">
          <FileUploadField
            id="commercialRegistration"
            name="commercialRegistration"
            label="Commercial Registration Certificate"
            file={value.commercialRegistration}
            onChange={(file) =>
              onChange({ ...value, commercialRegistration: file })
            }
            error={errors.commercialRegistration}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>

        {/* TIN Document */}
        <div className="see-form-field">
          <FileUploadField
            id="tinDocument"
            name="tinDocument"
            label="Tax Identification Number (TIN) Document"
            file={value.tinDocument}
            onChange={(file) => onChange({ ...value, tinDocument: file })}
            error={errors.tinDocument}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>
      </div>
    </div>
  );
}
