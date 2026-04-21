"use client";

import ClienteForm from "@/components/ClienteForm";
import { useClienteForm } from "@/hooks/useClienteForm";
import { use } from "react";

export default function EditarClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const formProps = useClienteForm(id);
  return <ClienteForm title="Editar Cliente" {...formProps} />;
}
