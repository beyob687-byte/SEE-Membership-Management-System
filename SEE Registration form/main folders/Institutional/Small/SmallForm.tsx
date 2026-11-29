"use client";

import InstitutionalForm from "../InstitutionalForm";
import type { InstitutionalFormProps } from "../institutionalTypes";

export default function SmallForm(props: InstitutionalFormProps) {
  return (
    <InstitutionalForm
      {...props}
      title="Small Institutional Member Information"
      description="Registration details for small-sized institutions and organizations."
    />
  );
}
