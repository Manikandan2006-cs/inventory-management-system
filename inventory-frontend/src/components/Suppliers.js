import { useEffect, useState } from 'react';
import { getSuppliers, createSupplier, updateSupplier, deleteSupplier } from '../api/supplier';

export default function Suppliers() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ supplierId: '', supplierName: '', phoneNumber: '', email: '', address: '' });
  const [editingId, setEditingId] = useState(null);
  const [err, setErr] = useState('');

  const load = async () => {
    try { setItems(await getSuppliers()); } catch { setErr('Failed to load suppliers'); }
  };
  useEffect(() => { load(); }, []);
  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const startEdit = (item) => {
    setEditingId(item.supplierId);
    setForm({
      supplierId: item.supplierId,
      supplierName: item.supplierName || '',
      phoneNumber: item.phoneNumber || '',
      email: item.email || '',
      address: item.address || ''
    });
  };
  const cancelEdit = () => { setEditingId(null); setForm({ supplierId: '', supplierName: '', phoneNumber: '', email: '', address: '' }); };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateSupplier(editingId, { ...form, supplierId: editingId });
        setItems(prev => prev.map(x => x.supplierId === editingId ? { ...x, ...form } : x));
      } else {
        const created = await createSupplier({ supplierName: form.supplierName, phoneNumber: form.phoneNumber, email: form.email, address: form.address });
        setItems(prev => [created, ...prev]);
      }
      cancelEdit();
    } catch { setErr('Save failed'); }
  };

  const remove = async (id) => {
    try { await deleteSupplier(id); setItems(prev => prev.filter(x => x.supplierId !== id)); }
    catch { setErr('Delete failed'); }
  };

  return (
    <div style={{ padding: 16 }} class="category">
      <h2>Suppliers</h2>
      {err && <div style={{ color: 'crimson' }}>{err}</div>}

      <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input name="supplierName" value={form.supplierName} onChange={change} placeholder="Name" required />
        <input name="phoneNumber" value={form.phoneNumber} onChange={change} placeholder="Phone" />
        <input name="email" value={form.email} onChange={change} placeholder="Email" />
        <input name="address" value={form.address} onChange={change} placeholder="Address" />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      <table style={{ width: '100%'}}class="tabes">
        <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Address</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.supplierId}>
              <td>{item.supplierId}</td>
              <td>{item.supplierName}</td>
              <td>{item.phoneNumber}</td>
              <td>{item.email}</td>
              <td>{item.address}</td>
              <td>
                <button onClick={() => startEdit(item)} style={{ marginRight: 6 }}>Edit</button>
                <button onClick={() => remove(item.supplierId)}>Delete</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan="6">No suppliers found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}