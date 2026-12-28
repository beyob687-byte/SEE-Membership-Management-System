import type { HonoraryMemberFormValues } from "./honoraryMemberSchema";

export type HonoraryMemberFormData = HonoraryMemberFormValues;

export type HonoraryMemberFormProps = {
  value: HonoraryMemberFormData;
  onChange: (data: HonoraryMemberFormData) => void;
};

export const initialHonoraryMemberValues: HonoraryMemberFormData = {
  status: "Honorary",
  applicantType: "Individual",
  currentPositionTitle: "",
  currentOrganization: "",
  foundingRelationship: "",
  yearOfInvolvement: "",
  foundingOrganization: "",
  roleDuringEstablishment: "",
  natureOfContribution: [],
  keyContributions: "",
  supportingEvidence: "",
  continuedEngagementInterest: [],
};