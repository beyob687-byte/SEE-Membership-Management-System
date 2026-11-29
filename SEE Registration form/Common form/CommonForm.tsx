"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { CommonFormData, CommonFormProps } from "./commonTypes";
import { commonSchema } from "./commonSchema";
import {
  referralOptions,
  membershipReasonOptions,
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
  } = useForm<CommonFormData>({
    resolver: zodResolver(commonSchema),
    defaultValues: value,
  });
  const fieldErrors = useRegistrationFieldErrors();

  useEffect(() => {
    const subscription = watch((data) => {
      onChange(data as CommonFormData);
    });

    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <section className="see-membership-form see-common-form">
      <div className="see-form-intro">
        <h2>Common Information</h2>
        <p>Please provide your basic contact information.</p>
      </div>

      <div className="see-form-grid see-form-grid--2">
        {/* Full Name */}
        <div className="see-form-field">
          <label htmlFor="common-fullName" className="flex items-center">
            <span>Full Name</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="common-fullName"
            {...register("fullName")}
            {...getRegistrationFieldAttributes("fullName", fieldErrors.fullName)}
            placeholder="Enter your full name"
          />
          <RegistrationFieldError
            fieldName="fullName"
            error={fieldErrors.fullName}
          />
        </div>

        {/* Email Address */}
        <div className="see-form-field">
          <label htmlFor="common-email" className="flex items-center">
            <span>Email Address</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="common-email"
            type="email"
            {...register("email")}
            {...getRegistrationFieldAttributes("email", fieldErrors.email)}
            placeholder="example@email.com"
          />
          <RegistrationFieldError
            fieldName="email"
            error={fieldErrors.email}
          />
        </div>

        {/* Phone Number */}
        <div className="see-form-field">
          <label htmlFor="common-phone" className="flex items-center">
            <span>Phone Number</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="common-phone"
            {...register("phone")}
            {...getRegistrationFieldAttributes("phone", fieldErrors.phone)}
            placeholder="+251 9XX XXX XXX"
          />
          <RegistrationFieldError
            fieldName="phone"
            error={fieldErrors.phone}
          />
        </div>

        {/* National ID / Fayda */}
        <div className="see-form-field">
          <label htmlFor="common-nationalId">
            National ID / Fayda (Optional)
          </label>
          <input
            id="common-nationalId"
            {...register("nationalId")}
            placeholder="Enter your ID number"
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
      </div>
    </section>
  );
}
