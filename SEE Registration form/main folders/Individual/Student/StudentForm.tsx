
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { studentSchema } from "./studentSchema";
import type { StudentFormProps, StudentFormData } from "./studentTypes";

import {
  getRegistrationFieldAttributes,
  RegistrationFieldError,
  useRegistrationFieldErrors,
} from "../../../Common form/registrationValidation";

import FileUploadField from "../../../Common form/FileUploadField";

const serviceAreas = [
  "Events",
  "Social media content",
  "Surveys",
  "App testing",
  "Other",
];

export default function StudentForm({ value, onChange }: StudentFormProps) {
  const { register, watch } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: value,
  });

  const fieldErrors = useRegistrationFieldErrors();

  const paymentOption = watch("paymentOption");

  useEffect(() => {
    const subscription = watch((data) => {
      onChange(data as StudentFormData);
    });

    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  return (
    <div className="see-membership-form">
      <div className="see-form-header">
        <h3>Student Membership Information</h3>
        <p>
          Complete your educational information and select your preferred
          student membership fee option.
        </p>
      </div>

      {/* A. Educational Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Educational Information
          </h4>
        </div>

        {/* Institution Name */}
        <div className="see-form-field">
          <label htmlFor="student-institutionName">
            University / College / Training Institution
          </label>

          <input
            id="student-institutionName"
            {...register("institutionName")}
            {...getRegistrationFieldAttributes(
              "institutionName",
              fieldErrors.institutionName
            )}
            placeholder="e.g. Addis Ababa University"
          />

          <RegistrationFieldError
            fieldName="institutionName"
            error={fieldErrors.institutionName}
          />
        </div>

        {/* Field of Study */}
        <div className="see-form-field">
          <label htmlFor="student-departmentOrField">
            Field of Study
          </label>

          <input
            id="student-departmentOrField"
            {...register("departmentOrField")}
            {...getRegistrationFieldAttributes(
              "departmentOrField",
              fieldErrors.departmentOrField
            )}
            placeholder="e.g. Computer Science"
          />

          <RegistrationFieldError
            fieldName="departmentOrField"
            error={fieldErrors.departmentOrField}
          />
        </div>

        {/* Academic Level */}
        <div className="see-form-field">
          <label htmlFor="student-academicLevel">
            Academic Level
          </label>

          <select
            id="student-academicLevel"
            {...register("academicLevel")}
            {...getRegistrationFieldAttributes(
              "academicLevel",
              fieldErrors.academicLevel
            )}
          >
            <option value="">Select academic level</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Other">Other</option>
          </select>

          <RegistrationFieldError
            fieldName="academicLevel"
            error={fieldErrors.academicLevel}
          />
        </div>

        {/* Expected Graduation Year */}
        <div className="see-form-field">
          <label htmlFor="student-expectedGraduationYear">
            Expected Graduation Year
          </label>

          <input
            id="student-expectedGraduationYear"
            type="number"
            {...register("expectedGraduationYear")}
            {...getRegistrationFieldAttributes(
              "expectedGraduationYear",
              fieldErrors.expectedGraduationYear
            )}
            placeholder="e.g. 2028"
          />

          <RegistrationFieldError
            fieldName="expectedGraduationYear"
            error={fieldErrors.expectedGraduationYear}
          />
        </div>
      </div>

      {/* B. Membership Fee Option */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Membership Fee Option
          </h4>

          <p className="text-sm text-gray-500">
            Select your preferred student membership option.
          </p>
        </div>

        {/* Pay ETB 800 */}
        <div className="see-form-field--full">
          <label className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-white hover:bg-[#163149]/5 hover:border-[#163149]/40 cursor-pointer">
            <input
              type="radio"
              value="online_payment"
              {...register("paymentOption")}
              className="mt-1"
            />

            <div className="text-sm">
              <span className="font-semibold text-gray-900">
                Pay Annual Membership Fee
              </span>

              <p className="text-gray-500 text-xs mt-1">
                ETB 800 annually.
              </p>
            </div>
          </label>
        </div>

        {/* In-kind Service */}
        <div className="see-form-field--full">
          <label className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-white cursor-pointer">
            <input
              type="radio"
              value="in_kind_service"
              {...register("paymentOption")}
              className="mt-1"
            />

            <div className="text-sm">
              <span className="font-semibold text-gray-900">
                In-kind Service Option
              </span>

              <p className="text-gray-500 text-xs mt-1">
                Contribute volunteer services instead of paying the
                membership fee, subject to SEE approval.
              </p>
            </div>
          </label>
        </div>

        <RegistrationFieldError
          fieldName="paymentOption"
          error={fieldErrors.paymentOption}
        />
      </div>

      {/* C. Preferred Service Areas */}
      {paymentOption === "in_kind_service" && (
        <div className="see-form-section">
          <div className="see-form-field--full">
            <h4 className="font-bold text-gray-900">
              Preferred Service Areas
            </h4>

            <p className="text-sm text-gray-500">
              Select the areas where you would prefer to contribute.
            </p>
          </div>

          <div className="see-form-field--full">
            <div className="see-form-grid--2 gap-2.5">
              {serviceAreas.map((service) => (
                <label
                  key={service}
                  className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 cursor-pointer text-xs sm:text-sm font-medium"
                >
                  <input
                    type="checkbox"
                    value={service}
                    {...register("preferredServiceAreas")}
                  />

                  <span>{service}</span>
                </label>
              ))}
            </div>

            <RegistrationFieldError
              fieldName="preferredServiceAreas"
              error={fieldErrors.preferredServiceAreas}
            />
          </div>
        </div>
      )}

      {/* D. Proof of Student Enrollment */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">
            Proof of Student Enrollment
          </h4>

          <p className="text-sm text-gray-500">
            Upload your Student ID, enrollment confirmation, or other
            reasonable proof of current student status.
          </p>
        </div>

        <div className="see-form-field see-form-field--full">
          <FileUploadField
            id="studentIdDocument"
            name="studentIdDocument"
            label="Student ID / Proof of Enrollment"
            file={value.studentIdDocument}
            onChange={(file) =>
              onChange({ ...value, studentIdDocument: file })
            }
            error={fieldErrors.studentIdDocument}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>
      </div>
    </div>
  );
}
