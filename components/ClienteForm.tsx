"use client";

import { ClienteFormState, UseClienteFormReturn } from "@/hooks/useClienteForm";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Typography,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useRouter } from "next/navigation";
import { ChangeEvent } from "react";

type Props = UseClienteFormReturn & { title: string };

const FIELD_MAX: Partial<Record<keyof ClienteFormState, number>> = {
  nombre: 50,
  apellidos: 100,
  identificacion: 20,
  telefonoCelular: 20,
  telefonoOtro: 20,
  direccion: 200,
  resenaPersonal: 200,
};

function field(
  label: string,
  key: keyof ClienteFormState,
  form: ClienteFormState,
  setField: Props["setField"],
  required = true,
  multiline = false,
) {
  const max = FIELD_MAX[key];
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <FormControl fullWidth required={required}>
        <InputLabel shrink>{label}</InputLabel>
        <OutlinedInput
          label={label}
          notched
          value={form[key] as string}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setField(key, e.target.value)
          }
          inputProps={max ? { maxLength: max } : undefined}
          multiline={multiline}
          rows={multiline ? 3 : undefined}
        />
      </FormControl>
    </Grid>
  );
}

export default function ClienteForm({
  title,
  form,
  intereses,
  loading,
  submitting,
  setField,
  submit,
}: Props) {
  const router = useRouter();

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setField("imagen", reader.result as string);
    reader.readAsDataURL(file);
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper elevation={1} sx={{ borderRadius: 2, bgcolor: "#ffffff" }}>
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
          {title}
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => router.push("/clientes")}
            sx={{ textTransform: "none" }}
            disabled={submitting}
          >
            ← Regresar
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={submit}
            sx={{ textTransform: "none" }}
            disabled={submitting}
          >
            {submitting ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              "Guardar"
            )}
          </Button>
        </Box>
      </Box>

      {/* Form */}
      <Box sx={{ px: 3, pb: 3 }}>
        <Grid container spacing={2}>
          {field("Nombre *", "nombre", form, setField)}
          {field("Apellidos *", "apellidos", form, setField)}
          {field("Identificación *", "identificacion", form, setField)}
          {field("Teléfono Celular *", "telefonoCelular", form, setField)}
          {field("Teléfono Otro *", "telefonoOtro", form, setField)}
          {field("Dirección *", "direccion", form, setField)}
          {field(
            "Reseña Personal *",
            "resenaPersonal",
            form,
            setField,
            true,
            true,
          )}

          {/* Fecha Nacimiento */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <DatePicker
              label="Fecha de Nacimiento *"
              value={form.fNacimiento}
              onChange={(v) => setField("fNacimiento", v)}
              slotProps={{ textField: { fullWidth: true, required: true } }}
            />
          </Grid>

          {/* Fecha Afiliación */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <DatePicker
              label="Fecha de Afiliación *"
              value={form.fAfiliacion}
              onChange={(v) => setField("fAfiliacion", v)}
              slotProps={{ textField: { fullWidth: true, required: true } }}
            />
          </Grid>

          {/* Sexo */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth required>
              <InputLabel>Sexo *</InputLabel>
              <Select
                label="Sexo *"
                value={form.sexo}
                onChange={(e) => setField("sexo", e.target.value)}
              >
                <MenuItem value="M">Masculino</MenuItem>
                <MenuItem value="F">Femenino</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Intereses */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth required>
              <InputLabel>Intereses *</InputLabel>
              <Select
                label="Intereses *"
                value={form.interesId}
                onChange={(e) => setField("interesId", e.target.value)}
              >
                {intereses.map((i) => (
                  <MenuItem key={i.id} value={i.id}>
                    {i.descripcion}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Image */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "text.secondary" }}>
              Imagen (opcional)
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Button
                variant="outlined"
                component="label"
                size="small"
                sx={{ textTransform: "none" }}
              >
                Seleccionar imagen
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </Button>
              {form.imagen && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.imagen}
                  alt="preview"
                  style={{
                    width: 80,
                    height: 80,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
