import client from './client';

export const getCategories = () => client.get('/Category').then(r => r.data);
export const getCategoryById = (id) => client.get(`/Category/${id}`).then(r => r.data);
export const createCategory = (payload) => client.post('/Category', payload).then(r => r.data);
export const updateCategory = (id, payload) => client.put(`/Category/${id}`, payload).then(r => r.status === 204 ? payload : r.data);
export const deleteCategory = (id) => client.delete(`/Category/${id}`).then(r => r.status === 204);