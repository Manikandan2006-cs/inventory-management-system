import { useEffect, useState } from 'react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../api/category';

export default function Categories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ categoryId: '', categoryName: '', categoryDescription: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const load = async () => {
    setLoading(true);
    setErr('');
    try {
      const data = await getCategories();
      setItems(data);
    } catch (e) {
      setErr('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const change = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const startEdit = (item) => {
    setEditingId(item.categoryId);
    setForm({
      categoryId: item.categoryId,
      categoryName: item.categoryName,
      categoryDescription: item.categoryDescription || ''
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ categoryId: '', categoryName: '', categoryDescription: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      if (editingId) {
        await updateCategory(editingId, {
          categoryId: editingId,
          categoryName: form.categoryName,
          categoryDescription: form.categoryDescription
        });
        setItems(prev => prev.map(x => x.categoryId === editingId
          ? { ...x, categoryName: form.categoryName, categoryDescription: form.categoryDescription }
          : x));
      } else {
        const created = await createCategory({
          categoryName: form.categoryName,
          categoryDescription: form.categoryDescription
        });
        setItems(prev => [created, ...prev]);
      }
      cancelEdit();
    } catch {
      setErr('Save failed');
    }
  };

  const remove = async (id) => {
    setErr('');
    try {
      await deleteCategory(id);
      setItems(prev => prev.filter(x => x.categoryId !== id));
    } catch {
      setErr('Delete failed');
    }
  };

  return (
    <div style={{ padding: 16 }} class="category">
      <h2>Categories</h2>

      {err && <div style={{ color: 'crimson', marginBottom: 8 }}>{err}</div>}
      <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          name="categoryName"
          value={form.categoryName}
          onChange={change}
          placeholder="Name"
          required
        />
        <input
          name="categoryDescription"
          value={form.categoryDescription}
          onChange={change}
          placeholder="Description"
        />
        <button type="submit">{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <table style={{ width: '100%'}} class="tabes">
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>ID</th>
              <th style={{ textAlign: 'left' }}>Name</th>
              <th style={{ textAlign: 'left' }}>Description</th>
              <th style={{ textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.categoryId}>
                <td>{item.categoryId}</td>
                <td>{item.categoryName}</td>
                <td>{item.categoryDescription}</td>
                <td>
                  <button onClick={() => startEdit(item)} style={{ marginRight: 6 }}>Edit</button>
                  <button onClick={() => remove(item.categoryId)}>Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan="4">No categories found.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}