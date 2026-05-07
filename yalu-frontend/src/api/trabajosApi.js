import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const trabajosApi = {
  // Obtener todos los trabajos (galería pública)
  getAllTrabajos: async () => {
    const response = await axios.get(`${API_URL}/trabajos/`);
    return response.data;
  },

  // Obtener un trabajo específico
  getTrabajoById: async (id) => {
    const response = await axios.get(`${API_URL}/trabajos/${id}/`);
    return response.data;
  },

  // Filtrar trabajos por tipo/categoría
  getTrabajosByCategoria: async (categoria) => {
    const response = await axios.get(`${API_URL}/trabajos/?categoria=${categoria}`);
    return response.data;
  },

  // Buscar trabajos por título/descripción
  searchTrabajos: async (query) => {
    const response = await axios.get(`${API_URL}/trabajos/?search=${query}`);
    return response.data;
  }
};