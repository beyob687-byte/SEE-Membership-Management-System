
export type CommonFormData = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  cityRegion: string;
  nationalId: string;
  nationalIdDocument: File | null;
  referralSource: string;
  membershipReasons: string[];
  areasOfInterest: string[];
  otherInterest: string;
};

export type CommonFormProps = {
  value: CommonFormData;
  onChange: (data: CommonFormData) => void;
};

export const initialCommonFormData: CommonFormData = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  cityRegion: "",
  nationalId: "",
  nationalIdDocument: null,
  referralSource: "",
  membershipReasons: [],
  areasOfInterest: [],
  otherInterest: "",
};
