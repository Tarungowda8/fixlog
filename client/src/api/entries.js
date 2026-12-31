import api from './axios.js';

export const listEntries = (params) => api.get('/entries', { params });
export const getEntry = (id) => api.get(`/entries/${id}`);
export const createEntry = (data) => api.post('/entries', data);
export const updateEntry = (id, data) => api.put(`/entries/${id}`, data);
export const deleteEntry = (id) => api.delete(`/entries/${id}`);
export const markWorked = (id) => api.post(`/entries/${id}/worked`);
export const matchEntries = (errorText) => api.post('/entries/match', { errorText });
