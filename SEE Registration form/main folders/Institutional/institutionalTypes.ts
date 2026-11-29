export interface InstitutionalFormData {
  institutionName: string;
  institutionType: string;
  registrationType: string;
  sector: string;
  yearEstablished: number | "";
  address: string;
  website: string;
  contactPersonName: string;
  contactPersonPosition: string;
  thematicFocusAreas: string;
  collaborationAreas: string[];
  beneficiaryGroups: string;
  supportPrograms: string[];
  registrationDocument: File | null;
  tinDocument: File | null;
}

export interface InstitutionalFormProps {
  value: InstitutionalFormData;
  onChange: (data: InstitutionalFormData) => void;
  title?: string;
  description?: string;
}
