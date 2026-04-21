"use client";

import { useClientes } from "@/hooks/useClientes";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  OutlinedInput,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

const TABLE_HEADER_BG = "#4285f4";

export default function ClientesPage() {
  const { clientes, loading, deleting, search, remove } = useClientes();
  const router = useRouter();

  const [filterNombre, setFilterNombre] = useState("");
  const [filterIdentificacion, setFilterIdentificacion] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSearch = () => search(filterNombre, filterIdentificacion);

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    await remove(deleteId);
    setDeleteId(null);
  };

  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "#ffffff",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          px: 3,
          pt: 3,
          pb: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Consulta de clientes
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => router.push("/clientes/nuevo")}
            sx={{ textTransform: "none", borderRadius: 1 }}
          >
            + Agregar
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => router.push("/home")}
            sx={{ textTransform: "none", borderRadius: 1 }}
          >
            ← Regresar
          </Button>
        </Box>
      </Box>

      {/* Filter bar */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          px: 3,
          pb: 2,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <OutlinedInput
          placeholder="Nombre"
          size="small"
          value={filterNombre}
          onChange={(e) => setFilterNombre(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          sx={{ flex: 1, minWidth: 160, bgcolor: "#fff" }}
        />
        <OutlinedInput
          placeholder="Identificación"
          size="small"
          value={filterIdentificacion}
          onChange={(e) => setFilterIdentificacion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          sx={{ flex: 1, minWidth: 160, bgcolor: "#fff" }}
        />
        <Tooltip title="Buscar">
          <IconButton
            onClick={handleSearch}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "50%",
              bgcolor: "#fff",
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <SearchIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Table */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: TABLE_HEADER_BG }}>
                <TableCell
                  sx={{
                    color: "#fff",
                    fontWeight: "bold",
                    borderBottom: "none",
                    width: "30%",
                  }}
                >
                  Identificación
                </TableCell>
                <TableCell
                  sx={{
                    color: "#fff",
                    fontWeight: "bold",
                    borderBottom: "none",
                  }}
                >
                  Nombre completo
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    color: "#fff",
                    fontWeight: "bold",
                    borderBottom: "none",
                    width: 120,
                  }}
                >
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clientes.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    align="center"
                    sx={{ py: 6, color: "text.secondary" }}
                  >
                    No se encontraron clientes.
                  </TableCell>
                </TableRow>
              ) : (
                clientes.map((cliente) => (
                  <TableRow
                    key={cliente.id}
                    sx={{
                      "&:last-child td": { borderBottom: 0 },
                      "&:hover": { bgcolor: "#f9fafb" },
                    }}
                  >
                    <TableCell sx={{ color: "text.secondary" }}>
                      {cliente.identificacion}
                    </TableCell>
                    <TableCell sx={{ color: "text.secondary" }}>
                      {cliente.nombre} {cliente.apellidos}
                    </TableCell>
                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <Tooltip title="Editar">
                        <IconButton
                          size="small"
                          sx={{ color: "text.secondary" }}
                          onClick={() => router.push(`/clientes/${cliente.id}`)}
                        >
                          <DriveFileRenameOutlineIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Eliminar">
                        <IconButton
                          size="small"
                          sx={{ color: "text.secondary" }}
                          onClick={() => setDeleteId(cliente.id)}
                        >
                          <DeleteForeverOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Delete confirmation dialog */}
      <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Está seguro de que desea eliminar este cliente? Esta acción no se
            puede deshacer.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)} disabled={deleting}>
            Cancelar
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={deleting}
          >
            {deleting ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Eliminar"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
