import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import { createTicket } from "../api/tickets";
import type { TicketPayload } from "../api/tickets"; // ← import type

const schema = yup.object({
  title: yup.string().required("Título é obrigatório"),
  description: yup.string().required("Descrição é obrigatória"),
  email: yup
    .string()
    .email("E-mail inválido")
    .required("E-mail é obrigatório"),
});

interface Props {
  onSuccess: () => void;
}

export function TicketForm({ onSuccess }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TicketPayload>({ resolver: yupResolver(schema) });

  const onSubmit = async (data: TicketPayload) => {
    await createTicket(data);
    reset();
    onSuccess();
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}> {/* ← sx */}
        Novo Chamado
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}
              style={{ display: "contents" }}> {/* ← form nativo, display:contents */}
          <TextField
            label="Título"
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          />
          <TextField
            label="Descrição"
            multiline
            rows={3}
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
          <TextField
            label="E-mail do cliente"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            sx={{ alignSelf: "flex-start" }}
          >
            {isSubmitting ? "Enviando..." : "Abrir Chamado"}
          </Button>
        </form>
      </Box>
    </Paper>
  );
}