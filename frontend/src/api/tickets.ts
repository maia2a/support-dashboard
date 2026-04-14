import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export interface Ticket {
  id: string;
  title: string;
  description: string;
  email: string;
  created_at: string;
  status: string;
}

export interface TicketPayload {
  title: string;
  description: string;
  email: string;
}

export const getTickets = () =>
  api.get<Ticket[]>("/tickets").then((r) => r.data);

export const createTicket = (data: TicketPayload) =>
  api.post<Ticket>("/tickets", data).then((r) => r.data);
