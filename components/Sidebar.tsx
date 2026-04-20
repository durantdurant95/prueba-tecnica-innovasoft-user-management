"use client";

import { useAuth } from "@/context/AuthContext";
import { AccountCircle } from "@mui/icons-material";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";

const DRAWER_WIDTH = 260;

const menuItems = [
  { label: "INICIO", href: "/home", badge: "IN" },
  { label: "Consulta Clientes", href: "/clientes", badge: "CC" },
];

type SidebarProps = {
  open: boolean;
};

export default function Sidebar({ open }: SidebarProps) {
  const { username } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Drawer
      variant="persistent"
      open={open}
      sx={{
        width: open ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          top: "64px",
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <Box
          sx={{
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <AccountCircle sx={{ fontSize: 64, color: "text.secondary" }} />
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            {username}
          </Typography>
        </Box>

        <Divider />

        <Typography
          variant="overline"
          sx={{ px: 2, pt: 2, pb: 1, color: "text.secondary" }}
        >
          MENÚ
        </Typography>

        <List disablePadding>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.href}
              selected={pathname === item.href}
              onClick={() => router.push(item.href)}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: "bold", color: "primary.main" }}
                >
                  {item.badge}
                </Typography>
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
