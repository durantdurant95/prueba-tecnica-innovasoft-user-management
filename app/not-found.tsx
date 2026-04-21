"use client";

import { Box, Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: "#f4f6f8",
      }}
    >
      <Typography variant="h1" sx={{ fontWeight: "bold", color: "#4285f4" }}>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary">
        Página no encontrada
      </Typography>
      <Button variant="contained" onClick={() => router.push("/home")}>
        Ir al inicio
      </Button>
    </Box>
  );
}
