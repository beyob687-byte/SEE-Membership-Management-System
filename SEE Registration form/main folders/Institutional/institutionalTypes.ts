
export interface InstitutionalFormData {
  // Institutional Information
  institutionType: string;
  yearEstablished: number | "";
  legalRegistrationType: string;
  registrationNumber: string;
  governmentBodyEstablishedByLaw: boolean;
  physicalAddress: string;
  fullTimeStaffCount: number | "";
  annualBudgetRange: string;
  website: string;
  institutionalProfileText: string;
  institutionLogo: File | null;

  // Engagement and Interests
  mainAreasOfWork: string;
  geographicCoverage: string;
  relevantExperience: string;
  areasOfCollaboration: string;
  expectedContribution: string;
  partnershipInterests: string;
  previousEngagement: "" | "Yes" | "No";

  // Authorized Representative
  contactPersonName: string;
  contactPersonPosition: string;
  representativeEmail: string;
  representativePhone: string;
  alternativeContact: string;
  representativeIsLegalHead: boolean;

  // Supporting Documents
  registrationCertificate: File | null;
  institutionalProfile: File | null;
  authorizationLetter: File | null;
}

export interface InstitutionalFormProps {
  value: InstitutionalFormData;
  onChange: (data: InstitutionalFormData) => void;
  title?: string;
  description?: string;
}
