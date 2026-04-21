"use client";

import { useAuth } from "@/context/AuthContext";
import { useSnackbar } from "@/context/SnackbarContext";
import { deleteCliente, listClientes, setAuthToken } from "@/lib/api";
import { useEffect, useState } from "react";

type Cliente = {
  id: string;
  identificacion: string;
  nombre: string;
  apellidos: string;
};

type UseClientesReturn = {
  clientes: Cliente[];
  loading: boolean;
  deleting: boolean;
  search: (nombre?: string, identificacion?: string) => void;
  remove: (id: string) => Promise<void>;
};

export function useClientes(): UseClientesReturn {
  const { userId, token } = useAuth();
  const { showSnackbar } = useSnackbar();

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const search = async (nombre = "", identificacion = "") => {
    if (!userId || !token) return;
    setLoading(true);
    try {
      setAuthToken(token);
      const res = await listClientes(userId, identificacion, nombre);
      setClientes(res.data ?? []);
    } catch {
      showSnackbar("Error al cargar la lista de clientes.", "error");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string) => {
    setDeleting(true);
    try {
      setAuthToken(token);
      await deleteCliente(id);
      showSnackbar("Cliente eliminado correctamente.", "success");
      setClientes((prev) => prev.filter((c) => c.id !== id));
    } catch {
      showSnackbar("Error al eliminar el cliente.", "error");
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    if (!userId || !token) return;
    let cancelled = false;
    setAuthToken(token);
    listClientes(userId, "", "")
      .then((res) => {
        if (!cancelled) setClientes(res.data ?? []);
      })
      .catch(() => {
        if (!cancelled)
          showSnackbar("Error al cargar la lista de clientes.", "error");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, token, showSnackbar]);

  return { clientes, loading, deleting, search, remove };
}
