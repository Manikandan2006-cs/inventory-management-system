import client from './client';

export const getProducts = () => client.get('/Product').then(r => r.data);
export const getProductById = (id) => client.get(`/Product/${id}`).then(r => r.data);
export const getProductByName = (name) => client.get(`/Product/byname/${encodeURIComponent(name)}`).then(r => r.data);
export const createProduct = (payload) => client.post('/Product', payload).then(r => r.data);
export const updateProduct = (id, payload) => client.put(`/Product/${id}`, payload).then(r => r.status === 204 ? payload : r.data);
export const deleteProduct = (id) => client.delete(`/Product/${id}`).then(r => r.status === 204);