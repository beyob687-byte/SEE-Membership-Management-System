
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { individualMemberSchema } from "./individualMemberSchema";
import type {
  IndividualMemberFormData,
  IndividualMemberFormProps,
} from "./individualMemberTypes";

import {
  getRegistrationFieldAttributes,
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "../../../Common form/registrationValidation";

export default function IndividualMemberForm({
  value,
  onChange,
}: IndividualMemberFormProps) {
  const {
    register,
    watch,
    setValue,
  } = useForm<IndividualMemberFormData>({
    resolver: zodResolver(individualMemberSchema),
    defaultValues: value,
  });

  const fieldErrors = useRegistrationFieldErrors();

  useEffect(() => {
    const subscription = watch((data) => {
      onChange(data as IndividualMemberFormData);
    });

    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="see-membership-form">
      {/* Header */}
      <div className="see-form-header">
        <h3>Individual Member Information</h3>
        <p>
          Provide your membership type and professional background.
        </p>
      </div>

      {/* A. Membership and Professional Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Membership and Professional Information
          </h4>
        </div>

        {/* Individual Membership Type - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="individualMembershipType">
            Individual Membership Type <span>*</span>
          </label>

          <select
            id="individualMembershipType"
            {...register("membershipType")}
            {...getRegistrationFieldAttributes(
              "membershipType",
              fieldErrors.membershipType
            )}
          >
            <option value="">Select membership type</option>
            <option value="Regular Individual">
              Regular Individual
            </option>
            <option value="Student">
              Student
            </option>
          </select>

          <RegistrationFieldError
            fieldName="membershipType"
            error={fieldErrors.membershipType}
          />
        </div>

        {/* Current Occupation - Mandatory */}
        <div className="see-form-field">
          <label htmlFor="ind-profession">
            Current Occupation <span>*</span>
          </label>

          <input
            id="ind-profession"
            type="text"
            {...register("profession")}
            {...getRegistrationFieldAttributes(
              "profession",
              fieldErrors.profession
            )}
            placeholder="e.g. Entrepreneur, Professional, Researcher, Student"
          />

          <RegistrationFieldError
            fieldName="profession"
            error={fieldErrors.profession}
          />
        </div>

        {/* Organization / Affiliation - Optional */}
        <div className="see-form-field">
          <label htmlFor="ind-organization">
            Organization / Affiliation (Optional)
          </label>

          <input
            id="ind-organization"
            type="text"
            {...register("organization")}
            placeholder="Enter your current institution or organization"
          />
        </div>

        {/* Professional Profile - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-linkedinProfile">
            Professional Profile (Optional)
          </label>

          <input
            id="ind-linkedinProfile"
            type="url"
            {...register("linkedinProfile")}
            placeholder="Enter your LinkedIn or other professional profile link"
          />
        </div>

        {/* Relevant Experience - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-relevantExperience">
            Relevant Experience (Optional)
          </label>

          <textarea
            id="ind-relevantExperience"
            rows={3}
            {...register("relevantExperience")}
            placeholder="Briefly describe your relevant experience."
          />
        </div>

        {/* Skills and Expertise - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-skillsAndExpertise">
            Skills and Expertise (Optional)
          </label>

          <textarea
            id="ind-skillsAndExpertise"
            rows={3}
            {...register("skillsAndExpertise")}
            placeholder="Describe the skills and expertise you can contribute."
          />
        </div>

        {/* Expected Contribution - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-expectedContribution">
            Expected Contribution (Optional)
          </label>

          <textarea
            id="ind-expectedContribution"
            rows={3}
            {...register("expectedContribution")}
            placeholder="Describe how you intend to contribute to SEE."
          />
        </div>

        {/* Profile Photo - Optional */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-profilePhoto">
            Profile Photo (Optional)
          </label>

          <input
            id="ind-profilePhoto"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setValue(
                "profilePhoto",
                e.target.files?.[0] ?? null,
                {
                  shouldDirty: true,
                  shouldValidate: true,
                }
              )
            }
          />

          <RegistrationFieldError
            fieldName="profilePhoto"
            error={fieldErrors.profilePhoto}
          />

          <p className="text-xs text-gray-500">
            Used for your member profile or directory, with your consent.
          </p>
        </div>
      </div>
    </div>
  );
}
