"use client";

import EnterpriseForm from "../EnterpriseForm";
import type { EnterpriseFormProps } from "../enterpriseTypes";

export default function EarlyStageForm(props: EnterpriseFormProps) {
  return (
    <EnterpriseForm
      {...props}
      title="Early-Stage Enterprise Information"
      description="Registration details for social enterprises operating for 0–3 years."
    />
  );
}
