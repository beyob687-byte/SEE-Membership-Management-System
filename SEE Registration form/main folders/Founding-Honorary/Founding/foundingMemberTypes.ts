import type { FoundingMemberFormValues } from "./foundingMemberSchema";

export type FoundingMemberFormData = FoundingMemberFormValues;

export type FoundingMemberFormProps = {
  value: FoundingMemberFormData;
  onChange: (data: FoundingMemberFormData) => void;
};

export const initialFoundingMemberValues: FoundingMemberFormData = {
  status: "Founding",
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