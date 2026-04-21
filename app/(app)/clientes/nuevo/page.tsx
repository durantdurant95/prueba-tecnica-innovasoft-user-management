"use client";

import ClienteForm from "@/components/ClienteForm";
import { useClienteForm } from "@/hooks/useClienteForm";

export default function NuevoClientePage() {
  const formProps = useClienteForm();
  return <ClienteForm title="Nuevo Cliente" {...formProps} />;
}
