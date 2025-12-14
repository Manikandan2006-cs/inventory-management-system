import client from './client';

export const getSales = () => client.get('/Sales').then(r => r.data);
export const getSaleById = (id) => client.get(`/Sales/${id}`).then(r => r.data);
export const createSale = (payload) => client.post('/Sales', payload).then(r => r.data);
export const updateSale = (id, payload) => client.put(`/Sales/${id}`, payload).then(r => r.status === 204 ? payload : r.data);
export const deleteSale = (id) => client.delete(`/Sales/${id}`).then(r => r.status === 204);