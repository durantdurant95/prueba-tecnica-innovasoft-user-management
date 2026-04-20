"use client";

import { useSnackbar } from "@/context/SnackbarContext";
import { registerRequest } from "@/lib/api";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormErrors = {
  username?: string;
  email?: string;
  password?: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!username.trim())
      newErrors.username = "El nombre de usuario es requerido.";
    if (!email.trim()) {
      newErrors.email = "La dirección de correo es requerida.";
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = "Ingrese un correo válido.";
    }
    if (!password) {
      newErrors.password = "La contraseña es requerida.";
    } else if (!PASSWORD_REGEX.test(password)) {
      newErrors.password =
        "La contraseña debe tener entre 8 y 20 caracteres, incluir números, al menos una mayúscula y una minúscula.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await registerRequest(username, email, password);
      showSnackbar("Usuario creado correctamente.", "success");
      router.push("/login");
    } catch {
      showSnackbar(
        "Hubo un inconveniente al registrar el usuario. Intente de nuevo.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Paper elevation={4} sx={{ p: 4, width: "100%", maxWidth: 420 }}>
        <Typography variant="h6" align="center" gutterBottom>
          Registro
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Nombre Usuario *"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={!!errors.username}
            helperText={errors.username}
            fullWidth
            autoComplete="username"
          />

          <TextField
            label="Dirección de correo *"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
            autoComplete="email"
          />

          <TextField
            label="Contraseña *"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            fullWidth
            autoComplete="new-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((v) => !v)}
                      edge="end"
                      aria-label={
                        showPassword
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            startIcon={
              loading ? <CircularProgress size={18} color="inherit" /> : null
            }
          >
            REGISTRARME
          </Button>

          <Typography variant="body2" align="center">
            ¿Ya tiene una cuenta?{" "}
            <Link href="/login" style={{ color: "inherit" }}>
              Inicie sesión
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
