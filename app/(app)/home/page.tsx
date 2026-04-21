import { Box, Typography } from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexGrow: 1,
        marginTop: 8,
      }}
    >
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", color: "primary.main" }}
      >
        Bienvenido
      </Typography>
    </Box>
  );
}
