"use client";

import InstitutionalForm from "../InstitutionalForm";
import type { InstitutionalFormProps } from "../institutionalTypes";

export default function LargeForm(props: InstitutionalFormProps) {
  return (
    <InstitutionalForm
      {...props}
      title="Large Institutional Member Information"
      description="Registration details for large-sized institutions and organizations."
    />
  );
}
