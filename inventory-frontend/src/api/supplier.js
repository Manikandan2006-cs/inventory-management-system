import client from './client';

export const getSuppliers = () => client.get('/Supplier').then(r => r.data);
export const getSupplierById = (id) => client.get(`/Supplier/${id}`).then(r => r.data);
export const createSupplier = (payload) => client.post('/Supplier', payload).then(r => r.data);
export const updateSupplier = (id, payload) => client.put(`/Supplier/${id}`, payload).then(r => r.status === 204 ? payload : r.data);
export const deleteSupplier = (id) => client.delete(`/Supplier/${id}`).then(r => r.status === 204);