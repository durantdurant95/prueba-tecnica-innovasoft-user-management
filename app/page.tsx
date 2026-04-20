"use client";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";

export default function LandingPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        p: 4,
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Gestión de Clientes
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Sistema de mantenimiento de clientes — Innovasoft S.A.
      </Typography>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Button component={Link} href="/login" variant="contained" size="large">
          Iniciar Sesión
        </Button>
        <Button
          component={Link}
          href="/register"
          variant="outlined"
          size="large"
        >
          Registrarse
        </Button>
      </Box>
    </Box>
  );
}
