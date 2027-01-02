
export type StudentFormData = {
  // A. Educational Information
  institutionName: string;
  departmentOrField: string;
  academicLevel: "" | "Undergraduate" | "Postgraduate" | "Other";
  expectedGraduationYear: string;

  // B. Membership Fee Option
  paymentOption: "" | "online_payment" | "in_kind_service";
  preferredServiceAreas: string[];

  // C. Supporting Documents
  studentIdDocument: File | null;
};

export type StudentFormProps = {
  value: StudentFormData;
  onChange: (data: StudentFormData) => void;
};

export const initialStudentFormData: StudentFormData = {
  institutionName: "",
  departmentOrField: "",
  academicLevel: "",
  expectedGraduationYear: "",
  paymentOption: "",
  preferredServiceAreas: [],
  studentIdDocument: null,
};
