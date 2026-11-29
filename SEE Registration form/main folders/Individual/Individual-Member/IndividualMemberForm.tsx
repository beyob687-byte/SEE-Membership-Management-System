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

const supportOptions = [
  "Networking & Collaboration",
  "Capacity Building & Training",
  "Policy Advocacy",
  "Knowledge Sharing",
  "Mentorship",
  "Technical & Advisory Support",
  "Partnership Development",
  "Funding & Donor Connections",
];

const skillOptions = [
  "Business Development",
  "Social Entrepreneurship",
  "Marketing & Communication",
  "Finance & Accounting",
  "Project Management",
  "Research",
  "Monitoring & Evaluation",
  "Technology & IT",
  "Legal & Policy",
  "Mentorship & Coaching",
];

export default function IndividualMemberForm({
  value,
  onChange,
}: IndividualMemberFormProps) {
  const {
    register,
    watch,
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
      <div className="see-form-header">
        <h3>Individual Member Profile</h3>
        <p>Complete your professional background and areas of interest.</p>
      </div>

      {/* Professional Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Professional Background</h4>
        </div>

        {/* Profession */}
        <div className="see-form-field">
          <label htmlFor="ind-profession" className="flex items-center">
            <span>Profession / Occupation</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="ind-profession"
            {...register("profession")}
            {...getRegistrationFieldAttributes("profession", fieldErrors.profession)}
            placeholder="e.g. Social Entrepreneur, Consultant, Researcher"
          />
          <RegistrationFieldError
            fieldName="profession"
            error={fieldErrors.profession}
          />
        </div>

        {/* Organization */}
        <div className="see-form-field">
          <label htmlFor="ind-organization">Organization / Workplace</label>
          <input
            id="ind-organization"
            {...register("organization")}
            placeholder="Your workplace or affiliated institution"
          />
        </div>

        {/* Job Title */}
        <div className="see-form-field">
          <label htmlFor="ind-jobTitle">Job Title</label>
          <input
            id="ind-jobTitle"
            {...register("jobTitle")}
            placeholder="e.g. Senior Project Manager"
          />
        </div>

        {/* Years of Experience */}
        <div className="see-form-field">
          <label htmlFor="ind-experienceYears">Years of Experience</label>
          <input
            id="ind-experienceYears"
            type="number"
            {...register("experienceYears", {
              setValueAs: (v) => (v === "" ? "" : Number(v)),
            })}
            {...getRegistrationFieldAttributes("experienceYears", fieldErrors.experienceYears)}
            min="0"
            placeholder="e.g. 5"
          />
          <RegistrationFieldError
            fieldName="experienceYears"
            error={fieldErrors.experienceYears}
          />
        </div>

        {/* Area of Expertise */}
        <div className="see-form-field see-form-field--full">
          <label htmlFor="ind-areaOfExpertise" className="flex items-center">
            <span>Area of Expertise</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <textarea
            id="ind-areaOfExpertise"
            {...register("areaOfExpertise")}
            {...getRegistrationFieldAttributes("areaOfExpertise", fieldErrors.areaOfExpertise)}
            rows={3}
            placeholder="Briefly describe your specialized skills and domains of expertise."
          />
          <RegistrationFieldError
            fieldName="areaOfExpertise"
            error={fieldErrors.areaOfExpertise}
          />
        </div>
      </div>

      {/* Skills & Support */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Skills & Collaboration Interests</h4>
        </div>

        <div className="see-form-field--full">
          <label className="font-semibold text-gray-900 mb-2 block">
            Skills You Can Share with the Community
          </label>
          <div className="see-form-grid--2 gap-2.5">
            {skillOptions.map((skill) => (
              <label
                key={skill}
                className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 cursor-pointer text-xs sm:text-sm font-medium"
              >
                <input
                  type="checkbox"
                  value={skill}
                  {...register("skills")}
                />
                <span>{skill}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="see-form-field--full mt-2">
          <label className="font-semibold text-gray-900 mb-2 block">
            How You Wish to Engage with SEE
          </label>
          <div className="see-form-grid--2 gap-2.5">
            {supportOptions.map((support) => (
              <label
                key={support}
                className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 cursor-pointer text-xs sm:text-sm font-medium"
              >
                <input
                  type="checkbox"
                  value={support}
                  {...register("supportInterests")}
                />
                <span>{support}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
