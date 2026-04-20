# Prueba Técnica — Innovasoft S.A. | User Management

A client management (CRUD) web application built as a technical assessment for **Innovasoft S.A.** It covers registration, listing, detail view, updating, searching, and deletion of clients, along with authentication flows.

## Objective

Design a small application that provides a graphical solution for the classic **Client Maintenance** problem, allowing:

1. Register
2. List
3. Detail
4. Update
5. Search
6. Delete

## Tech Stack

- **Framework:** Next.js (React, TypeScript)
- **UI Library:** Material UI (MUI) — following Material Design principles
- **State Management:** React Context API (`useContext`, `useReducer`)
- **HTTP Client:** Axios (async/await)
- **Hooks:** `useEffect`, `useState`, `useReducer`, `useContext`
- **Styling:** Responsive, executive color scheme

## API

**Base URL:** `https://pruebareactjs.test-class.com/Api/`

**Swagger docs:** `https://pruebareactjs.test-class.com/Api/swagger/index.html`

### Endpoints

| Method | Endpoint                    | Description                                       |
| ------ | --------------------------- | ------------------------------------------------- |
| POST   | `api/Authenticate/login`    | Login — returns JWT token and userId              |
| POST   | `api/Authenticate/register` | Register a new system user                        |
| GET    | `api/Intereses/Listado`     | Fetch list of interests                           |
| POST   | `api/Cliente/Listado`       | Search/list clients (Bearer token required)       |
| GET    | `api/Cliente/Obtener/{id}`  | Get client details (Bearer token required)        |
| POST   | `api/Cliente/Crear`         | Create a new client (Bearer token required)       |
| POST   | `api/Cliente/Actualizar`    | Update an existing client (Bearer token required) |
| DELETE | `api/Cliente/Eliminar/{id}` | Delete a client (Bearer token required)           |

## Pages & Components

### Login (`/login`)

- Username and password are required fields.
- "Remember me" checkbox persists the username in local storage.
- Link to the registration page for new users.
- On success, stores JWT token and userId for subsequent API calls.

### Register (`/register`)

- All fields are required (username, email, password).
- Email format validation.
- Password: 8–20 characters, must contain numbers, at least one uppercase and one lowercase letter.

### Home (`/`)

- Landing page after a successful login.
- Side menu with **INICIO** and **Consulta Clientes** links.
- Displays the logged-in username in the top bar and side menu.
- Logout button in the top-right corner.

### Client Query (`/clientes`)

- Table listing clients with columns: Identificación, Nombre completo, Acciones.
- Filter inputs for Nombre and Identificación.
- **Add** button to create a new client.
- **Edit** (pencil) icon to open the maintenance form pre-populated with client data.
- **Delete** (trash) icon with confirmation modal before deletion.
- **Back** button to return to Home.

### Client Maintenance (`/clientes/mantenimiento`)

- Used for both creating and editing a client.
- All fields are required (marked with `*`) except the client image.
- Client fields:
  - Nombre (max 50), Apellidos (max 100), Identificación (max 20)
  - Teléfono Celular (max 20), Teléfono Otro (max 20)
  - Dirección (max 200), Reseña Personal (max 200)
  - Fecha de Nacimiento, Fecha de Afiliación
  - Sexo (`M` / `F`)
  - Intereses (dropdown loaded from API)
  - Imagen (optional, stored as base64)
- Redirects to the Client Query page after save.

### 404 Error Page

- Displayed when navigating to a non-existent route.
- Shows a 404 message with navigation back to the app.

## Notifications

- API errors show a Snackbar with an error message.
- Successful create/update/delete operations show a success Snackbar.

## Getting Started

Install dependencies and run the development server:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
