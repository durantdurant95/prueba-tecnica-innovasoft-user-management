import axios from "axios";

const API_BASE_URL = "https://pruebareactjs.test-class.com/Api/";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common["Authorization"];
  }
}

// Auth
export const loginRequest = (username: string, password: string) =>
  apiClient.post<{
    token: string;
    expiration: string;
    userid: string;
    username: string;
  }>("api/Authenticate/login", { username, password });

export const registerRequest = (
  username: string,
  email: string,
  password: string,
) =>
  apiClient.post<{ status: string; message: string }>(
    "api/Authenticate/register",
    { username, email, password },
  );

export type ClienteDetalle = {
  id: string;
  usuarioId: string;
  nombre: string;
  apellidos: string;
  identificacion: string;
  telefonoCelular: string;
  telefonoOtro: string;
  direccion: string;
  resenaPersonal: string;
  fNacimiento: string;
  fAfiliacion: string;
  sexo: string;
  interesesId: string;
  imagen: string;
};

export type ClienteCrearPayload = {
  usuarioId: string;
  nombre: string;
  apellidos: string;
  identificacion: string;
  celular: string;
  otroTelefono: string;
  direccion: string;
  resennaPersonal: string;
  fNacimiento: string;
  fAfiliacion: string;
  sexo: string;
  interesFK: string;
  imagen: string;
};

export type ClienteActualizarPayload = ClienteCrearPayload & { id: string };

export type Interes = {
  id: string;
  descripcion: string;
};

// Interests
export const getIntereses = () =>
  apiClient.get<Interes[]>("api/Intereses/Listado");

// Clients
export const listClientes = (
  usuarioId: string,
  identificacion?: string,
  nombre?: string,
) =>
  apiClient.post<
    { id: string; identificacion: string; nombre: string; apellidos: string }[]
  >("api/Cliente/Listado", {
    usuarioId,
    identificacion: identificacion ?? "",
    nombre: nombre ?? "",
  });

export const getCliente = (id: string) =>
  apiClient.get<ClienteDetalle>(`api/Cliente/Obtener/${id}`);

export const createCliente = (data: ClienteCrearPayload) =>
  apiClient.post("api/Cliente/Crear", data);

export const updateCliente = (data: ClienteActualizarPayload) =>
  apiClient.post("api/Cliente/Actualizar", data);

export const deleteCliente = (id: string) =>
  apiClient.delete(`api/Cliente/Eliminar/${id}`);

export default apiClient;
