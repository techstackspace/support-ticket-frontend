import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const createTicket = (data) => api.post("/tickets", data);
export const getTickets = (params) => api.get("/tickets", { params });
export const getTicketById = (id) => api.get(`/tickets/${id}`);
export const updateTicketStatus = (id, status) => api.put(`/tickets/${id}/status`, { status });

export default api;
