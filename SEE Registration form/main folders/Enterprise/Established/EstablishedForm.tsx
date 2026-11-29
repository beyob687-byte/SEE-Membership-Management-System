"use client";

import EnterpriseForm from "../EnterpriseForm";
import type { EnterpriseFormProps } from "../enterpriseTypes";

export default function EstablishedForm(props: EnterpriseFormProps) {
  return (
    <EnterpriseForm
      {...props}
      title="Established Enterprise Information"
      description="Registration details for social enterprises operating for more than 3 years."
    />
  );
}
