import client from './client';

export const getPurchases = () => client.get('/Purchase').then(r => r.data);
export const getPurchaseById = (id) => client.get(`/Purchase/${id}`).then(r => r.data);
export const createPurchase = (payload) => client.post('/Purchase', payload).then(r => r.data);
export const updatePurchase = (id, payload) => client.put(`/Purchase/${id}`, payload).then(r => r.status === 204 ? payload : r.data);
export const deletePurchase = (id) => client.delete(`/Purchase/${id}`).then(r => r.status === 204);