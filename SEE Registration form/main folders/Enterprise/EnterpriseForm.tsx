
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
    title: "Primacy of Social or Environmental Mission",
    description:
      "The enterprise's mission addresses social or environmental issues, and its impact is integrated into its business model.",
  },
  {
    id: "market",
    title: "Market-Based Revenue Model (Financial Viability)",
    description:
      "The enterprise earns a significant portion of its operational income through selling products or services.",
  },
  {
    id: "reinvestment",
    title: "Profit Reinvestment & Asset Locking",
    description:
      "The enterprise reinvests a substantial share of its net profit or surplus into its social or environmental mission.",
  },
  {
    id: "governance",
    title: "Transparent Governance & Ethical Operations",
    description:
      "The enterprise follows accountable governance and tracks its social or environmental impact alongside financial performance.",
  },
];

export default function EnterpriseForm({
  value,
  onChange,
  title = "Enterprise Information",
  description = "Complete the details about your enterprise.",
}: EnterpriseFormProps) {
  const errors = useRegistrationFieldErrors();

  const selectedCharacteristics =
    value.socialEnterpriseCharacteristics ?? [];

  const handleCharacteristicToggle = (id: string) => {
    const updated = selectedCharacteristics.includes(id)
      ? selectedCharacteristics.filter((item) => item !== id)
      : [...selectedCharacteristics, id];

    onChange({
      ...value,
      socialEnterpriseCharacteristics: updated,
    });
  };

  return (
    <div className="see-membership-form">
      {/* Section Header */}
      <div className="see-form-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      {/* Enterprise Profile */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Enterprise Profile
          </h4>
        </div>

        {/* Company Name */}
        <div className="see-form-field">
          <label htmlFor="companyName">
            Company / Enterprise Name
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>

          <input
            id="companyName"
            name="companyName"
            type="text"
            data-validation-field="companyName"
            value={value.companyName}
            onChange={(e) =>
              onChange({ ...value, companyName: e.target.value })
            }
            placeholder="e.g. Green Innovations Ethiopia"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "error-companyName" : undefined
            }
          />

          <RegistrationFieldError
            fieldName="companyName"
            error={errors.companyName}
          />
        </div>

        {/* Year Established */}
        <div className="see-form-field">
          <label htmlFor="yearEstablished">
            Year of Establishment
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
                yearEstablished:
                  e.target.value === "" ? "" : Number(e.target.value),
              })
            }
            placeholder="e.g. 2022"
            min="1900"
            max={new Date().getFullYear()}
            aria-invalid={Boolean(errors.yearEstablished)}
            aria-describedby={
              errors.yearEstablished ? "error-yearEstablished" : undefined
            }
          />

          <RegistrationFieldError
            fieldName="yearEstablished"
            error={errors.yearEstablished}
          />
        </div>

        {/* Legal Status */}
        <div className="see-form-field">
          <label htmlFor="legalStatus">
            Legal Status
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>

          <select
            id="legalStatus"
            name="legalStatus"
            data-validation-field="legalStatus"
            value={value.legalStatus}
            onChange={(e) =>
              onChange({ ...value, legalStatus: e.target.value })
            }
            aria-invalid={Boolean(errors.legalStatus)}
            aria-describedby={
              errors.legalStatus ? "error-legalStatus" : undefined
            }
          >
            <option value="">Select legal status</option>

            {legalStatusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <RegistrationFieldError
            fieldName="legalStatus"
            error={errors.legalStatus}
          />
        </div>

        {/* Sector */}
        <div className="see-form-field">
          <label htmlFor="sector">
            Operating Sector
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>

          <input
            id="sector"
            name="sector"
            type="text"
            data-validation-field="sector"
            value={value.sector}
            onChange={(e) =>
              onChange({ ...value, sector: e.target.value })
            }
            placeholder="e.g. Agriculture, Healthcare, Renewable Energy"
            aria-invalid={Boolean(errors.sector)}
            aria-describedby={errors.sector ? "error-sector" : undefined}
          />

          <RegistrationFieldError
            fieldName="sector"
            error={errors.sector}
          />
        </div>

        {/* Address */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="address">
            Physical Address / City / Sub-City
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>

          <input
            id="address"
            name="address"
            type="text"
            data-validation-field="address"
            value={value.address}
            onChange={(e) =>
              onChange({ ...value, address: e.target.value })
            }
            placeholder="e.g. Addis Ababa, Bole Sub-city"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "error-address" : undefined}
          />

          <RegistrationFieldError
            fieldName="address"
            error={errors.address}
          />
        </div>

        {/* Website / Social Links */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="websiteOrSocialLinks">
            Website / Social Links
            <span className="text-gray-500 text-xs ml-1">(Optional)</span>
          </label>

          <input
            id="websiteOrSocialLinks"
            name="websiteOrSocialLinks"
            type="text"
            data-validation-field="websiteOrSocialLinks"
            value={value.websiteOrSocialLinks}
            onChange={(e) =>
              onChange({
                ...value,
                websiteOrSocialLinks: e.target.value,
              })
            }
            placeholder="e.g. https://myenterprise.et or @enterprise_et"
          />
        </div>
      </div>

      {/* Key Contact Person */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Key Contact Person
          </h4>
        </div>

        {/* Contact Person Name */}
        <div className="see-form-field">
          <label htmlFor="contactPersonName">
            Contact Person Full Name
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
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
            placeholder="e.g. Abebe Kebede"
            aria-invalid={Boolean(errors.contactPersonName)}
            aria-describedby={
              errors.contactPersonName
                ? "error-contactPersonName"
                : undefined
            }
          />

          <RegistrationFieldError
            fieldName="contactPersonName"
            error={errors.contactPersonName}
          />
        </div>

        {/* Contact Person Position */}
        <div className="see-form-field">
          <label htmlFor="contactPersonPosition">
            Position / Title
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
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
            placeholder="e.g. Founder & Managing Director"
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

      {/* Social & Environmental Impact */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Social & Environmental Impact
          </h4>
        </div>

        {/* Primary Social / Environmental Problem */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="socialEnvironmentalProblem">
            Primary Social / Environmental Problem Solved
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
            placeholder="Describe the primary social or environmental problem your enterprise addresses."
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
          <label htmlFor="targetBeneficiaries">
            Target Beneficiaries
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>

          <input
            id="targetBeneficiaries"
            name="targetBeneficiaries"
            type="text"
            data-validation-field="targetBeneficiaries"
            value={value.targetBeneficiaries}
            onChange={(e) =>
              onChange({
                ...value,
                targetBeneficiaries: e.target.value,
              })
            }
            placeholder="e.g. Smallholder farmers, youth, low-income women"
            aria-invalid={Boolean(errors.targetBeneficiaries)}
            aria-describedby={
              errors.targetBeneficiaries
                ? "error-targetBeneficiaries"
                : undefined
            }
          />

          <RegistrationFieldError
            fieldName="targetBeneficiaries"
            error={errors.targetBeneficiaries}
          />
        </div>

        {/* Profit Reinvestment */}
        <div className="see-form-field--full">
          <label
            htmlFor="profitReinvestment"
            className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-gray-50/50 hover:bg-[#163149]/5 hover:border-[#163149]/40 transition-colors cursor-pointer"
          >
            <input
              id="profitReinvestment"
              name="profitReinvestment"
              type="checkbox"
              checked={value.profitReinvestment}
              onChange={(e) =>
                onChange({
                  ...value,
                  profitReinvestment: e.target.checked,
                })
              }
              className="mt-0.5"
            />

            <div className="text-sm">
              <span className="font-semibold text-gray-900">
                50% or More of Profit Reinvested in Mission
              </span>

              <p className="text-gray-500 text-xs mt-0.5">
                Our enterprise reinvests at least 50% of its net profit
                or surplus into its social or environmental mission.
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
            Review the characteristics below and select those that
            apply to your enterprise.
          </p>
        </div>

        <div className="see-form-choice-list see-form-field--full">
          {socialEnterpriseCharacteristics.map((char) => {
            const isChecked = selectedCharacteristics.includes(char.id);

            return (
              <label
                key={char.id}
                htmlFor={`char-${char.id}`}
                className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-white hover:bg-[#163149]/5 hover:border-[#163149]/40 transition-colors cursor-pointer"
              >
                <input
                  id={`char-${char.id}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCharacteristicToggle(char.id)}
                  className="mt-0.5"
                />

                <div className="text-sm">
                  <span className="font-semibold text-gray-900">
                    {char.title}
                  </span>

                  <p className="text-gray-500 text-xs mt-0.5">
                    {char.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Supporting Documents */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Supporting Documents
          </h4>

          <p className="text-sm text-gray-500 mt-1">
            Upload your commercial registration certificate and TIN document.
            Both documents are required.
          </p>
        </div>

        {/* Commercial Registration */}
        <div className="see-form-field">
          <FileUploadField
            id="commercialRegistration"
            name="commercialRegistration"
            label="Commercial Registration Certificate *"
            file={value.commercialRegistration}
            onChange={(file) =>
              onChange({
                ...value,
                commercialRegistration: file,
              })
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
            label="Tax Identification Number (TIN) Document *"
            file={value.tinDocument}
            onChange={(file) =>
              onChange({
                ...value,
                tinDocument: file,
              })
            }
            error={errors.tinDocument}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>
      </div>
    </div>
  );
}
