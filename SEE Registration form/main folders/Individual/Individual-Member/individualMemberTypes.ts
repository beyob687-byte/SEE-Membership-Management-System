
export type IndividualMemberFormData = {
  membershipType: "" | "Regular Individual" | "Student";
  profession: string;
  organization: string;
  linkedinProfile: string;
  relevantExperience: string;
  skillsAndExpertise: string;
  expectedContribution: string;
  profilePhoto: File | null;
};

export type IndividualMemberFormProps = {
  value: IndividualMemberFormData;
  onChange: (data: IndividualMemberFormData) => void;
};

export const initialIndividualMemberFormData: IndividualMemberFormData = {
  membershipType: "",
  profession: "",
  organization: "",
  linkedinProfile: "",
  relevantExperience: "",
  skillsAndExpertise: "",
  expectedContribution: "",
  profilePhoto: null,
};
