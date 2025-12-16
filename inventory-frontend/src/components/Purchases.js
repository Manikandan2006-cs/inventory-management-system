import { useEffect, useState } from 'react';
import { getPurchases, createPurchase, updatePurchase, deletePurchase } from '../api/purchase';

export default function Purchases() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    purchaseId: '', productId: '', supplierId: '', quantity: '', discount: '', purchasePrice: '', purchaseDate: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState('');

  const load = async () => {
    try { setItems(await getPurchases()); } catch { setErr('Failed to load purchases'); }
  };
  useEffect(() => { load(); }, []);
  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const startEdit = (item) => {
    setEditingId(item.purchaseId);
    setForm({
      purchaseId: item.purchaseId,
      productId: item.productId ?? '',
      supplierId: item.supplierId ?? '',
      quantity: item.quantity ?? '',
      discount: item.discount ?? '',
      purchasePrice: item.purchasePrice ?? '',
      purchaseDate: (item.purchaseDate || '').slice(0, 10)
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ purchaseId: '', productId: '', supplierId: '', quantity: '', discount: '', purchasePrice: '', purchaseDate: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        productId: Number(form.productId),
        supplierId: Number(form.supplierId),
        quantity: Number(form.quantity),
        discount: Number(form.discount || 0),
        purchasePrice: Number(form.purchasePrice),
        purchaseDate: form.purchaseDate // ISO date string
      };
      if (editingId) {
        await updatePurchase(editingId, { ...payload, purchaseId: editingId });
        setItems(prev => prev.map(x => x.purchaseId === editingId ? { ...x, ...payload, purchaseId: editingId } : x));
      } else {
        const created = await createPurchase(payload);
        setItems(prev => [created, ...prev]);
      }
      cancelEdit();
    } catch { setErr('Save failed'); }
  };

  const remove = async (id) => {
    try { await deletePurchase(id); setItems(prev => prev.filter(x => x.purchaseId !== id)); }
    catch { setErr('Delete failed'); }
  };

  return (
    <div style={{ padding: 16 }} class="category"> 
      <h2>Purchases</h2>
      {err && <div style={{ color: 'crimson' }}>{err}</div>}

      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 12 }}>
        <input name="productId" type="number" value={form.productId} onChange={change} placeholder="ProductId" required />
        <input name="supplierId" type="number" value={form.supplierId} onChange={change} placeholder="SupplierId" required />
        <input name="quantity" type="number" value={form.quantity} onChange={change} placeholder="Quantity" required />
        <input name="discount" type="number" value={form.discount} onChange={change} placeholder="Discount" />
        <input name="purchasePrice" type="number" value={form.purchasePrice} onChange={change} placeholder="Price" required />
        <input name="purchaseDate" type="date" value={form.purchaseDate} onChange={change} placeholder="Date" required />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      <table style={{ width: '100%'}}class="tabes">
        <thead><tr><th>ID</th><th>ProductId</th><th>SupplierId</th><th>Qty</th><th>Discount</th><th>Price</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.purchaseId}>
              <td>{item.purchaseId}</td>
              <td>{item.productId}</td>
              <td>{item.supplierId}</td>
              <td>{item.quantity}</td>
              <td>{item.discount}</td>
              <td>{item.purchasePrice}</td>
              <td>{String(item.purchaseDate).slice(0, 10)}</td>
              <td>
                <button onClick={() => startEdit(item)} style={{ marginRight: 6 }}>Edit</button>
                <button onClick={() => remove(item.purchaseId)}>Delete</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan="8">No purchases found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}