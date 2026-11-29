"use client";

import InstitutionalForm from "../InstitutionalForm";
import type { InstitutionalFormProps } from "../institutionalTypes";

export default function MediumForm(props: InstitutionalFormProps) {
  return (
    <InstitutionalForm
      {...props}
      title="Medium Institutional Member Information"
      description="Registration details for medium-sized institutions and organizations."
    />
  );
}
