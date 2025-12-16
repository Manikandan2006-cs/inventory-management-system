import { useEffect, useState } from 'react';
import { getSales, createSale, updateSale, deleteSale } from '../api/sales';

export default function Sales() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    salesId: '', customerName: '', productId: '', quantity: '', discount: '', sellingPrice: '', saleDate: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState('');

  const load = async () => {
    try { setItems(await getSales()); } catch { setErr('Failed to load sales'); }
  };
  useEffect(() => { load(); }, []);
  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const startEdit = (item) => {
    setEditingId(item.salesId);
    setForm({
      salesId: item.salesId,
      customerName: item.customerName || '',
      productId: item.productId ?? '',
      quantity: item.quantity ?? '',
      discount: item.discount ?? '',
      sellingPrice: item.sellingPrice ?? '',
      saleDate: (item.saleDate || '').slice(0, 10)
    });
  };
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ salesId: '', customerName: '', productId: '', quantity: '', discount: '', sellingPrice: '', saleDate: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        customerName: form.customerName,
        productId: Number(form.productId),
        quantity: Number(form.quantity),
        discount: Number(form.discount || 0),
        sellingPrice: Number(form.sellingPrice),
        saleDate: form.saleDate
      };
      if (editingId) {
        await updateSale(editingId, { ...payload, salesId: editingId });
        setItems(prev => prev.map(x => x.salesId === editingId ? { ...x, ...payload, salesId: editingId } : x));
      } else {
        const created = await createSale(payload);
        setItems(prev => [created, ...prev]);
      }
      cancelEdit();
    } catch { setErr('Save failed'); }
  };

  const remove = async (id) => {
    try { await deleteSale(id); setItems(prev => prev.filter(x => x.salesId !== id)); }
    catch { setErr('Delete failed'); }
  };

  return (
    <div style={{ padding: 16 }} class="category">
      <h2>Sales</h2>
      {err && <div style={{ color: 'crimson' }}>{err}</div>}

      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 12 }}>
        <input name="customerName" value={form.customerName} onChange={change} placeholder="Customer" required />
        <input name="productId" type="number" value={form.productId} onChange={change} placeholder="ProductId" required />
        <input name="quantity" type="number" value={form.quantity} onChange={change} placeholder="Quantity" required />
        <input name="discount" type="number" value={form.discount} onChange={change} placeholder="Discount" />
        <input name="sellingPrice" type="number" value={form.sellingPrice} onChange={change} placeholder="Price" required />
        <input name="saleDate" type="date" value={form.saleDate} onChange={change} placeholder="Date" required />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      <table style={{ width: '100%'}}class="tabes">
        <thead><tr><th>ID</th><th>Customer</th><th>ProductId</th><th>Qty</th><th>Discount</th><th>Price</th><th>Date</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.salesId}>
              <td>{item.salesId}</td>
              <td>{item.customerName}</td>
              <td>{item.productId}</td>
              <td>{item.quantity}</td>
              <td>{item.discount}</td>
              <td>{item.sellingPrice}</td>
              <td>{String(item.saleDate).slice(0, 10)}</td>
              <td>
                <button onClick={() => startEdit(item)} style={{ marginRight: 6 }}>Edit</button>
                <button onClick={() => remove(item.salesId)}>Delete</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan="8">No sales found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}