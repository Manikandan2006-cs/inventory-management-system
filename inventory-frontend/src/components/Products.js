import { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/product';

export default function Products() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    productId: '', productName: '', stockKeepingUnit: '', price: '', quantity: '',
    categoryId: '', supplierId: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState('');

  const load = async () => {
    try { setItems(await getProducts()); } catch { setErr('Failed to load products'); }
  };
  useEffect(() => { load(); }, []);
  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const startEdit = (item) => {
    setEditingId(item.productId);
    setForm({
      productId: item.productId,
      productName: item.productName || '',
      stockKeepingUnit: item.stockKeepingUnit || '',
      price: item.price ?? '',
      quantity: item.quantity ?? '',
      categoryId: item.categoryId ?? '',
      supplierId: item.supplierId ?? ''
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ productId: '', productName: '', stockKeepingUnit: '', price: '', quantity: '', categoryId: '', supplierId: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        productName: form.productName,
        stockKeepingUnit: form.stockKeepingUnit,
        price: Number(form.price),
        quantity: Number(form.quantity),
        categoryId: Number(form.categoryId),
        supplierId: Number(form.supplierId)
      };
      if (editingId) {
        await updateProduct(editingId, { ...payload, productId: editingId });
        setItems(prev => prev.map(x => x.productId === editingId ? { ...x, ...payload, productId: editingId } : x));
      } else {
        const created = await createProduct(payload);
        setItems(prev => [created, ...prev]);
      }
      cancelEdit();
    } catch { setErr('Save failed'); }
  };

  const remove = async (id) => {
    try { await deleteProduct(id); setItems(prev => prev.filter(x => x.productId !== id)); }
    catch { setErr('Delete failed'); }
  };

  return (
    <div style={{ padding: 16 }} class="category">
      <h2>Products</h2>
      {err && <div style={{ color: 'crimson' }}>{err}</div>}
      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 12 }}>
        <input name="productName" value={form.productName} onChange={change} placeholder="Name" required />
        <input name="stockKeepingUnit" value={form.stockKeepingUnit} onChange={change} placeholder="SKU" />
        <input name="price" type="number" value={form.price} onChange={change} placeholder="Price" />
        <input name="quantity" type="number" value={form.quantity} onChange={change} placeholder="Quantity" />
        <input name="categoryId" type="number" value={form.categoryId} onChange={change} placeholder="CategoryId" />
        <input name="supplierId" type="number" value={form.supplierId} onChange={change} placeholder="SupplierId" />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      <table style={{ width: '100%'}}class="tabes">
        <thead><tr><th>ID</th><th>Name</th><th>SKU</th><th>Price</th><th>Qty</th><th>CategoryId</th><th>SupplierId</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.productId}>
              <td>{item.productId}</td>
              <td>{item.productName}</td>
              <td>{item.stockKeepingUnit}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>{item.categoryId}</td>
              <td>{item.supplierId}</td>
              <td>
                <button onClick={() => startEdit(item)} style={{ marginRight: 6 }}>Edit</button>
                <button onClick={() => remove(item.productId)}>Delete</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan="8">No products found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}