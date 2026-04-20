"use client";

import { useAuth } from "@/context/AuthContext";
import { useSnackbar } from "@/context/SnackbarContext";
import { ExitToApp, Menu as MenuIcon } from "@mui/icons-material";
import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

type TopBarProps = {
  onMenuToggle: () => void;
};

export default function TopBar({ onMenuToggle }: TopBarProps) {
  const { username, logout } = useAuth();
  const { showSnackbar } = useSnackbar();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    showSnackbar("Sesión cerrada.", "info");
    router.push("/login");
  };

  return (
    <AppBar position="fixed">
      <Toolbar>
        <IconButton edge="start" onClick={onMenuToggle} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 1 }}
        >
          COMPANIA PRUEBA
        </Typography>

        <Typography variant="body2" sx={{ mr: 1 }}>
          {username}
        </Typography>
        <IconButton onClick={handleLogout} aria-label="Cerrar sesión">
          <ExitToApp />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
