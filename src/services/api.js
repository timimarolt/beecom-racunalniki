import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const getStoritve = async () => {
  const response = await api.get('/storitve');
  return response.data;
};

export const getStoritevById = async (id) => {
  const response = await api.get(`/storitve/${id}`);
  return response.data;
};

export default api;