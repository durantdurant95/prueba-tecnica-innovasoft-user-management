"use client";

import { useAuth } from "@/context/AuthContext";
import { useSnackbar } from "@/context/SnackbarContext";
import {
  ClienteCrearPayload,
  ClienteDetalle,
  Interes,
  createCliente,
  getCliente,
  getIntereses,
  setAuthToken,
  updateCliente,
} from "@/lib/api";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export type ClienteFormState = {
  nombre: string;
  apellidos: string;
  identificacion: string;
  telefonoCelular: string;
  telefonoOtro: string;
  direccion: string;
  resenaPersonal: string;
  fNacimiento: Dayjs | null;
  fAfiliacion: Dayjs | null;
  sexo: string;
  interesId: string;
  imagen: string;
};

const emptyForm: ClienteFormState = {
  nombre: "",
  apellidos: "",
  identificacion: "",
  telefonoCelular: "",
  telefonoOtro: "",
  direccion: "",
  resenaPersonal: "",
  fNacimiento: null,
  fAfiliacion: null,
  sexo: "",
  interesId: "",
  imagen: "",
};

function mapApiToForm(data: ClienteDetalle): ClienteFormState {
  return {
    nombre: data.nombre,
    apellidos: data.apellidos,
    identificacion: data.identificacion,
    telefonoCelular: data.telefonoCelular,
    telefonoOtro: data.telefonoOtro,
    direccion: data.direccion,
    resenaPersonal: data.resenaPersonal,
    fNacimiento: data.fNacimiento ? dayjs(data.fNacimiento) : null,
    fAfiliacion: data.fAfiliacion ? dayjs(data.fAfiliacion) : null,
    sexo: data.sexo,
    interesId: data.interesesId,
    imagen: data.imagen ?? "",
  };
}

export type FormErrors = Partial<Record<keyof ClienteFormState, string>>;

export type UseClienteFormReturn = {
  form: ClienteFormState;
  errors: FormErrors;
  intereses: Interes[];
  loading: boolean;
  submitting: boolean;
  setField: <K extends keyof ClienteFormState>(
    key: K,
    value: ClienteFormState[K],
  ) => void;
  submit: () => Promise<void>;
};

export function useClienteForm(id?: string): UseClienteFormReturn {
  const { userId, token } = useAuth();
  const { showSnackbar } = useSnackbar();
  const router = useRouter();
  const isEdit = !!id;

  const [form, setForm] = useState<ClienteFormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [intereses, setIntereses] = useState<Interes[]>([]);
  const [loadingIntereses, setLoadingIntereses] = useState(true);
  const [loadingCliente, setLoadingCliente] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token) return;
    setAuthToken(token);
    getIntereses()
      .then((res) => setIntereses(res.data ?? []))
      .catch(() => showSnackbar("Error al cargar los intereses.", "error"))
      .finally(() => setLoadingIntereses(false));
  }, [token, showSnackbar]);

  useEffect(() => {
    if (!id || !token) return;
    setAuthToken(token);
    getCliente(id)
      .then((res) => setForm(mapApiToForm(res.data)))
      .catch(() =>
        showSnackbar("Error al cargar los datos del cliente.", "error"),
      )
      .finally(() => setLoadingCliente(false));
  }, [id, token, showSnackbar]);

  const setField = <K extends keyof ClienteFormState>(
    key: K,
    value: ClienteFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    const required: (keyof ClienteFormState)[] = [
      "nombre",
      "apellidos",
      "identificacion",
      "telefonoCelular",
      "telefonoOtro",
      "direccion",
      "resenaPersonal",
      "fNacimiento",
      "fAfiliacion",
      "sexo",
      "interesId",
    ];
    for (const key of required) {
      const val = form[key];
      if (!val || (typeof val === "string" && !val.trim())) {
        next[key] = "Campo requerido";
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!userId || !token) return;
    if (!validate()) return;
    setSubmitting(true);
    try {
      setAuthToken(token);
      const payload: ClienteCrearPayload = {
        usuarioId: userId,
        nombre: form.nombre,
        apellidos: form.apellidos,
        identificacion: form.identificacion,
        celular: form.telefonoCelular,
        otroTelefono: form.telefonoOtro,
        direccion: form.direccion,
        resennaPersonal: form.resenaPersonal,
        fNacimiento: form.fNacimiento ? form.fNacimiento.toISOString() : "",
        fAfiliacion: form.fAfiliacion ? form.fAfiliacion.toISOString() : "",
        sexo: form.sexo,
        interesFK: form.interesId,
        imagen: form.imagen,
      };
      if (isEdit && id) {
        await updateCliente({ ...payload, id });
        showSnackbar("Cliente actualizado correctamente.", "success");
      } else {
        await createCliente(payload);
        showSnackbar("Cliente creado correctamente.", "success");
      }
      router.push("/clientes");
    } catch {
      showSnackbar("Error al guardar el cliente.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    form,
    errors,
    intereses,
    loading: loadingIntereses || loadingCliente,
    submitting,
    setField,
    submit,
  };
}
