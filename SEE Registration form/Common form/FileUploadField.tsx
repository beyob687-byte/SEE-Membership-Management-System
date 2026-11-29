"use client";

import { useRef, useState } from "react";
import { validateMembershipFile } from "@/lib/membership";

interface FileUploadFieldProps {
  id: string;
  name: string;
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  required?: boolean;
  error?: string;
  helpText?: string;
  accept?: string;
}

export default function FileUploadField({
  id,
  name,
  label,
  file,
  onChange,
  required = false,
  error,
  helpText = "Accepted formats: PDF, JPG, PNG (Max: 5 MB)",
  accept = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png",
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    if (!selected) {
      setLocalError(null);
      onChange(null);
      return;
    }

    const validation = validateMembershipFile(selected);
    if (!validation.valid) {
      setLocalError(validation.error || "Invalid file");
      onChange(null);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setLocalError(null);
    onChange(selected);
  };

  const handleRemove = () => {
    setLocalError(null);
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const activeError = error || localError;

  return (
    <div className="see-form-field">
      <label htmlFor={id} className="flex items-center">
        <span>{label}</span>
        {required && (
          <span className="text-red-500 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* Hidden native input */}
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        data-validation-field={name}
        aria-invalid={Boolean(activeError)}
        aria-describedby={
          activeError ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border file:border-[#007a6e]/20 file:text-xs file:font-semibold file:bg-white file:text-[#007a6e] hover:file:bg-[#007a6e]/5 cursor-pointer rounded-lg border border-gray-300 p-2 focus:outline-none focus:border-[#007a6e] focus:ring-2 focus:ring-[#007a6e]/20"
      />

      {/* Chosen file preview and remove button */}
      {file && (
        <div className="mt-1.5 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs">
          <div className="flex items-center space-x-2 truncate">
            <svg
              className="h-4 w-4 text-[#007a6e] flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
            <span className="font-medium text-gray-800 truncate">{file.name}</span>
            <span className="text-gray-400">
              ({(file.size / 1024).toFixed(0)} KB)
            </span>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="ml-3 text-red-600 hover:text-red-800 font-semibold transition-colors duration-150 focus:outline-none"
          >
            Remove
          </button>
        </div>
      )}

      {helpText && !activeError && (
        <p id={`${id}-help`} className="see-form-help">
          {helpText}
        </p>
      )}

      {activeError && (
        <p id={`${id}-error`} role="alert" className="see-form-error">
          {activeError}
        </p>
      )}
    </div>
  );
}
