"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { useAuth } from "@/context/AuthContext";
import { Box } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { token, loaded } = useAuth();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(true);

  useEffect(() => {
    if (loaded && !token) router.replace("/login");
  }, [loaded, token, router]);

  if (!loaded || !token) return null;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      <TopBar onMenuToggle={() => setDrawerOpen((v) => !v)} />
      <Sidebar open={drawerOpen} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: "64px",
          transition: "margin 0.2s",
          p: { xs: 2, sm: 3 },
          minHeight: "calc(100vh - 64px)",
          bgcolor: "#f4f6f8",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
