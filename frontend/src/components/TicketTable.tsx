import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid"; // ← import type
import { Chip, Paper } from "@mui/material";
import type { Ticket } from "../api/tickets";        // ← import type

const columns: GridColDef[] = [
  { field: "title", headerName: "Título", flex: 1 },
  { field: "email", headerName: "E-mail", flex: 1 },
  { field: "description", headerName: "Descrição", flex: 2 },
  {
    field: "created_at",
    headerName: "Criado em",
    width: 180,
    valueFormatter: (v: string) => new Date(v).toLocaleString("pt-BR"),
  },
  {
    field: "status",
    headerName: "Status",
    width: 120,
    renderCell: (p) => (
      <Chip label={p.value} color="success" size="small" />
    ),
  },
];

interface Props {
  tickets: Ticket[];
  loading: boolean;
}

export function TicketTable({ tickets, loading }: Props) {
  return (
    <Paper elevation={2}>
      <DataGrid
        rows={tickets}
        columns={columns}
        loading={loading}
        autoHeight
        pageSizeOptions={[10, 25]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
      />
    </Paper>
  );
}