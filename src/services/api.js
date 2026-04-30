import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const getOptions = (data) => API.post('/options', data);
export const reserveCar = (data) => API.post('/reserve', data);
export const modifyReservation = (id, data) => API.put(`/reservations/${id}`, data);
export const cancelReservation = (id) => API.delete(`/reservations/${id}`);

export default API;