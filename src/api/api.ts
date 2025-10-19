import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 5000,
});

export const getTurfs = () => api.get("/turfs").then(res => res.data);
export const getTurf = (id: number | string) => api.get(`/turfs/${id}`).then(res => res.data);