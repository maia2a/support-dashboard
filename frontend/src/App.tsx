import { useEffect, useState, useCallback } from "react";
import { Container, Typography } from "@mui/material"; // ← removeu Box
import type { Ticket } from "./api/tickets";           // ← import type
import { getTickets } from "./api/tickets";
import { TicketForm } from "./components/TicketForm";
import { TicketTable } from "./components/TicketTable";

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getTickets();
      setTickets(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 4 }}> {/* ← sx */}
        Support Dashboard
      </Typography>
      <TicketForm onSuccess={fetchTickets} />
      <TicketTable tickets={tickets} loading={loading} />
    </Container>
  );
}