
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  CommonFormData,
  CommonFormProps,
} from "./commonTypes";

import { commonSchema } from "./commonSchema";

import {
  referralOptions,
  membershipReasonOptions,
  areasOfInterestOptions,
} from "./commonOptions";

import {
  getRegistrationFieldAttributes,
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "./registrationValidation";

export default function CommonForm({
  value,
  onChange,
}: CommonFormProps) {
  const {
    register,
    watch,
    setValue,
  } = useForm<CommonFormData>({
    resolver: zodResolver(commonSchema),
    defaultValues: value,
  });

  const fieldErrors = useRegistrationFieldErrors();

  const selectedAreasOfInterest = watch("areasOfInterest");

  const showOtherInterest =
    Array.isArray(selectedAreasOfInterest) &&
    selectedAreasOfInterest.includes("Other");

  useEffect(() => {
    const subscription = watch((data) => {
      onChange(data as CommonFormData);
    });

    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const nationalIdDocumentRegistration =
    register("nationalIdDocument");

  return (
    <section className="see-membership-form see-common-form">
      <div className="see-form-intro">
        <h2>Common Information</h2>
        <p>Please provide your basic contact information.</p>
      </div>

      <div className="see-form-grid see-form-grid--2">

        {/* Full Name */}
        <div className="see-form-field">
          <label htmlFor="common-fullName">
            Full Name <span className="text-red-500">*</span>
          </label>

          <input
            id="common-fullName"
            {...register("fullName")}
            {...getRegistrationFieldAttributes(
              "fullName",
              fieldErrors.fullName
            )}
            placeholder="Enter your full name"
          />

          <RegistrationFieldError
            fieldName="fullName"
            error={fieldErrors.fullName}
          />
        </div>

        {/* Email */}
        <div className="see-form-field">
          <label htmlFor="common-email">
            Email Address <span className="text-red-500">*</span>
          </label>

          <input
            id="common-email"
            type="email"
            {...register("email")}
            {...getRegistrationFieldAttributes(
              "email",
              fieldErrors.email
            )}
            placeholder="example@email.com"
          />

          <RegistrationFieldError
            fieldName="email"
            error={fieldErrors.email}
          />
        </div>

        {/* Phone */}
        <div className="see-form-field">
          <label htmlFor="common-phone">
            Phone Number <span className="text-red-500">*</span>
          </label>

          <input
            id="common-phone"
            {...register("phone")}
            {...getRegistrationFieldAttributes(
              "phone",
              fieldErrors.phone
            )}
            placeholder="+251 9XX XXX XXX"
          />

          <RegistrationFieldError
            fieldName="phone"
            error={fieldErrors.phone}
          />
        </div>

        {/* Country */}
        <div className="see-form-field">
          <label htmlFor="common-country">
            Country <span className="text-red-500">*</span>
          </label>

          <input
            id="common-country"
            {...register("country")}
            {...getRegistrationFieldAttributes(
              "country",
              fieldErrors.country
            )}
            placeholder="Enter your country"
          />

          <RegistrationFieldError
            fieldName="country"
            error={fieldErrors.country}
          />
        </div>

        {/* City / Region */}
        <div className="see-form-field">
          <label htmlFor="common-cityRegion">
            City / Region <span className="text-red-500">*</span>
          </label>

          <input
            id="common-cityRegion"
            {...register("cityRegion")}
            {...getRegistrationFieldAttributes(
              "cityRegion",
              fieldErrors.cityRegion
            )}
            placeholder="Enter your city or region"
          />

          <RegistrationFieldError
            fieldName="cityRegion"
            error={fieldErrors.cityRegion}
          />
        </div>

        {/* National ID Number */}
        <div className="see-form-field">
          <label htmlFor="common-nationalId">
            National ID / Fayda Number (Optional)
          </label>

          <input
            id="common-nationalId"
            {...register("nationalId")}
            placeholder="Enter your ID number"
          />
        </div>

        {/* National ID Document */}
        <div className="see-form-field">
          <label htmlFor="common-nationalIdDocument">
            National ID / Fayda Copy (Optional)
          </label>

          <input
            id="common-nationalIdDocument"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            name={nationalIdDocumentRegistration.name}
            ref={nationalIdDocumentRegistration.ref}
            onBlur={nationalIdDocumentRegistration.onBlur}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;

              setValue("nationalIdDocument", file, {
                shouldValidate: true,
                shouldDirty: true,
              });
            }}
          />

          <p className="text-sm text-gray-500 mt-1">
            Accepted formats: PDF, JPG, PNG. Maximum size: 5 MB.
          </p>

          <RegistrationFieldError
            fieldName="nationalIdDocument"
            error={fieldErrors.nationalIdDocument}
          />
        </div>

        {/* Referral Source */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="common-referralSource">
            How did you hear about SEE?
          </label>

          <select
            id="common-referralSource"
            {...register("referralSource")}
          >
            <option value="">Select an option</option>

            {referralOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Membership Reasons */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h3 className="text-base font-bold text-gray-900">
            Why do you want to join SEE?
            <span className="text-red-500 ml-1">*</span>
          </h3>

          <p className="text-sm text-gray-500 mt-0.5">
            Select all reasons that apply to you.
          </p>
        </div>

        <div className="see-form-grid see-form-grid--choices see-form-field--full">
          {membershipReasonOptions.map((reason, index) => (
            <label
              key={reason}
              htmlFor={`reason-${index}`}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-[#007a6e]/5 hover:border-[#007a6e]/30 cursor-pointer text-sm"
            >
              <input
                id={`reason-${index}`}
                type="checkbox"
                value={reason}
                {...register("membershipReasons")}
              />

              <span>{reason}</span>
            </label>
          ))}
        </div>

        <RegistrationFieldError
          fieldName="membershipReasons"
          error={fieldErrors.membershipReasons}
        />
      </div>

      {/* Areas of Interest */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h3 className="text-base font-bold text-gray-900">
            Areas of Interest
            <span className="text-red-500 ml-1">*</span>
          </h3>

          <p className="text-sm text-gray-500 mt-0.5">
            Select all areas that match your interests.
          </p>
        </div>

        <div className="see-form-grid see-form-grid--choices see-form-field--full">
          {areasOfInterestOptions.map((interest, index) => (
            <label
              key={interest}
              htmlFor={`interest-${index}`}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-[#007a6e]/5 hover:border-[#007a6e]/30 cursor-pointer text-sm"
            >
              <input
                id={`interest-${index}`}
                type="checkbox"
                value={interest}
                {...register("areasOfInterest")}
              />

              <span>{interest}</span>
            </label>
          ))}
        </div>

        <RegistrationFieldError
          fieldName="areasOfInterest"
          error={fieldErrors.areasOfInterest}
        />

        {/* Other Interest */}
        {showOtherInterest && (
          <div className="see-form-field see-form-field--full mt-4">
            <label htmlFor="common-otherInterest">
              Please specify your other area of interest
            </label>

            <textarea
              id="common-otherInterest"
              {...register("otherInterest")}
              placeholder="Describe your area of interest..."
              rows={3}
            />
          </div>
        )}
      </div>
    </section>
  );
}
