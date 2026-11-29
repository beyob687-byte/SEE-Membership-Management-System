import { membershipOptions } from "./membershipOptions";

// Derive valid category and subcategory IDs directly from membershipOptions as the single source of truth
export type MembershipCategoryId = (typeof membershipOptions)[number]["id"];

export type MembershipSubcategoryId =
  (typeof membershipOptions)[number]["subcategories"][number]["id"];

export type MembershipSubcategory = {
  id: MembershipSubcategoryId;
  title: string;
  description: string;
  fee: string;
};

export type MembershipCategory = {
  id: MembershipCategoryId;
  title: string;
  description: string;
  subcategories: readonly MembershipSubcategory[];
};

export type MembershipSelection = {
  category: MembershipCategoryId;
  subcategory: MembershipSubcategoryId;
};
