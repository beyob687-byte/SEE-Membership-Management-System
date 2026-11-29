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

const volunteerServices = [
  "Event Ushering",
  "Content Creation",
  "Surveying",
  "Tech Support",
];

export default function StudentForm({ value, onChange }: StudentFormProps) {
  const {
    register,
    watch,
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: value,
  });
  const fieldErrors = useRegistrationFieldErrors();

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
        <p>Complete your education, project, and membership information.</p>
      </div>

      {/* Educational Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Educational Information</h4>
        </div>

        {/* University / College */}
        <div className="see-form-field">
          <label htmlFor="student-institutionName" className="flex items-center">
            <span>University / College / TVET</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="student-institutionName"
            {...register("institutionName")}
            {...getRegistrationFieldAttributes("institutionName", fieldErrors.institutionName)}
            placeholder="e.g. Addis Ababa University"
          />
          <RegistrationFieldError
            fieldName="institutionName"
            error={fieldErrors.institutionName}
          />
        </div>

        {/* Department / Field */}
        <div className="see-form-field">
          <label htmlFor="student-departmentOrField" className="flex items-center">
            <span>Department / Field of Study</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="student-departmentOrField"
            {...register("departmentOrField")}
            {...getRegistrationFieldAttributes("departmentOrField", fieldErrors.departmentOrField)}
            placeholder="e.g. Economics, Computer Science"
          />
          <RegistrationFieldError
            fieldName="departmentOrField"
            error={fieldErrors.departmentOrField}
          />
        </div>

        {/* Graduation Year */}
        <div className="see-form-field">
          <label htmlFor="student-graduationYear" className="flex items-center">
            <span>Expected Graduation Year</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="student-graduationYear"
            type="number"
            {...register("graduationYear", {
              setValueAs: (v) => (v === "" ? "" : Number(v)),
            })}
            {...getRegistrationFieldAttributes("graduationYear", fieldErrors.graduationYear)}
            placeholder="e.g. 2026"
            min={new Date().getFullYear()}
          />
          <RegistrationFieldError
            fieldName="graduationYear"
            error={fieldErrors.graduationYear}
          />
        </div>

        {/* Student ID */}
        <div className="see-form-field">
          <label htmlFor="student-studentId" className="flex items-center">
            <span>Student ID Number</span>
            <span className="text-red-500 ml-1" aria-hidden="true">*</span>
          </label>
          <input
            id="student-studentId"
            {...register("studentId")}
            {...getRegistrationFieldAttributes("studentId", fieldErrors.studentId)}
            placeholder="e.g. UGR/1234/15"
          />
          <RegistrationFieldError
            fieldName="studentId"
            error={fieldErrors.studentId}
          />
        </div>
      </div>

      {/* Project Information */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Project / Idea (Optional)</h4>
          <p className="text-sm text-gray-500">
            Tell us about any social enterprise project or concept you are working on.
          </p>
        </div>

        <div className="see-form-field see-form-field--full">
          <label htmlFor="student-projectName">Project Name</label>
          <input
            id="student-projectName"
            {...register("projectName")}
            placeholder="Enter your project or initiative name"
          />
        </div>

        <div className="see-form-field see-form-field--full">
          <label htmlFor="student-projectDescription">Project Summary</label>
          <textarea
            id="student-projectDescription"
            {...register("projectDescription")}
            rows={4}
            placeholder="Briefly describe what your project aims to accomplish."
          />
        </div>
      </div>

      {/* Volunteer Track Option */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Volunteer Track Opportunity</h4>
        </div>

        <div className="see-form-field--full">
          <label
            htmlFor="student-volunteerTrack"
            className="flex items-start gap-3 p-3.5 border border-gray-200 rounded-xl bg-white hover:bg-[#007a6e]/5 hover:border-[#007a6e]/40 cursor-pointer"
          >
            <input
              id="student-volunteerTrack"
              type="checkbox"
              {...register("volunteerTrack")}
              className="mt-0.5"
            />
            <div className="text-sm">
              <span className="font-semibold text-gray-900">
                Interested in Volunteer Service Option
              </span>
              <p className="text-gray-500 text-xs mt-0.5">
                Contribute 15–20 volunteer hours per year in place of or alongside
                membership fee (subject to SEE confirmation).
              </p>
            </div>
          </label>
        </div>

        {/* Volunteer Preferred Services */}
        <div className="see-form-field--full">
          <label className="font-semibold text-gray-900 mb-2 block">
            Preferred Volunteer Activities
          </label>
          <div className="see-form-grid--2 gap-2.5">
            {volunteerServices.map((svc) => (
              <label
                key={svc}
                className="flex items-center gap-2.5 p-2.5 border border-gray-200 rounded-lg bg-white hover:bg-[#007a6e]/5 cursor-pointer text-xs sm:text-sm font-medium"
              >
                <input
                  type="checkbox"
                  value={svc}
                  {...register("preferredVolunteerServices")}
                />
                <span>{svc}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Supporting Documents */}
      <div className="see-form-section">
        <div className="see-form-field--full">
          <h4 className="font-bold text-gray-900">Supporting Student Documents</h4>
          <p className="text-sm text-gray-500">
            Upload valid proof of student enrollment.
          </p>
        </div>

        <div className="see-form-field">
          <FileUploadField
            id="studentIdDocument"
            name="studentIdDocument"
            label="Student ID Card / Proof of Enrollment"
            file={value.studentIdDocument}
            onChange={(file) => onChange({ ...value, studentIdDocument: file })}
            error={fieldErrors.studentIdDocument}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>

        <div className="see-form-field">
          <FileUploadField
            id="enrollmentProof"
            name="enrollmentProof"
            label="Additional Enrollment Letter (Optional)"
            file={value.enrollmentProof}
            onChange={(file) => onChange({ ...value, enrollmentProof: file })}
            error={fieldErrors.enrollmentProof}
            helpText="PDF, JPG, or PNG (Max 5 MB)"
          />
        </div>
      </div>
    </div>
  );
}
