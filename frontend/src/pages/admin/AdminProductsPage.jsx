import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { FormField } from '../../components/common/FormField';
import {
  createAdminProduct,
  deleteAdminProduct,
  fetchAdminCategories,
  fetchAdminProducts,
  updateAdminProduct,
} from '../../services/adminService';

const EMPTY_FORM = {
  name: '',
  category_id: '',
  display_order: 0,
  is_active: true,
};

export function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  async function loadAll() {
    setLoading(true);
    setError('');
    try {
      const [prodRes, catRes] = await Promise.all([
        fetchAdminProducts(),
        fetchAdminCategories(),
      ]);
      setProducts(prodRes?.products || []);
      setCategories(catRes?.categories || []);
    } catch (err) {
      setError(err?.message || 'Unable to load items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category_id: categories[0] ? String(categories[0].id) : '',
    });
    setFormError('');
    setModalOpen(true);
  }

  function openEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || '',
      category_id: String(product.category_id || ''),
      display_order: product.display_order ?? 0,
      is_active: Boolean(product.is_active),
    });
    setFormError('');
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        category_id: Number(form.category_id),
        description: '',
        display_order: form.display_order,
        is_active: form.is_active,
      };
      if (editingId) {
        await updateAdminProduct(editingId, payload);
      } else {
        await createAdminProduct(payload);
      }
      setModalOpen(false);
      await loadAll();
    } catch (err) {
      setFormError(err?.message || 'Failed to save item.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`Remove item "${product.name}" from the website?`)) {
      return;
    }
    setError('');
    try {
      await deleteAdminProduct(product.id);
      await loadAll();
    } catch (err) {
      setError(err?.message || 'Failed to delete item.');
    }
  }

  return (
    <>
      <Helmet>
        <title>Items | Admin | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-navy">Items</h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Add or remove item names shown on the public website. Only the item name and category
              are displayed.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Item
          </Button>
        </div>

        {error && (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
          {loading ? (
            <div className="flex items-center gap-2 px-5 py-8 text-sm text-ink-secondary">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading items…
            </div>
          ) : products.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-ink-muted">
              No items added yet. Click <strong>Add Item</strong> to list your first item.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-surface-muted text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  <tr>
                    <th className="px-5 py-3">Item Name</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-surface-muted/50">
                      <td className="px-5 py-3 font-semibold text-navy">{product.name}</td>
                      <td className="px-5 py-3 text-ink-secondary">{product.category_name || '—'}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            product.is_active
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {product.is_active ? 'Visible' : 'Hidden'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(product)}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-md p-2 text-steel hover:bg-surface-muted hover:text-navy"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            aria-label={`Delete ${product.name}`}
                            className="rounded-md p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-navy">
                {editingId ? 'Edit Item' : 'Add Item'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface-muted"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <FormField id="item-name" label="Item Name" required>
                <input
                  id="item-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter item name"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                />
              </FormField>

              <FormField id="item-cat" label="Category" required>
                <select
                  id="item-cat"
                  required
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-navy"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={String(c.id)}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-navy">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  />
                  Show on website
                </label>
                <label className="inline-flex items-center gap-2">
                  <span>Order:</span>
                  <input
                    type="number"
                    value={form.display_order}
                    onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                    className="w-20 rounded-md border border-slate-300 px-2 py-1 text-sm"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={saving}>
                  {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Add Item'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
