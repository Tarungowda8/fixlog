import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, withCredentials: true });

// Turns any failed request into one readable message
export const errorMessage = (err) => {
  const data = err.response?.data;
  if (data?.details?.length) return data.details.map((d) => d.msg || d.message).join(', ');
  return data?.message || 'Cannot reach the server';
};

export default api;
