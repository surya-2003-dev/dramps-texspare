import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { FormField } from '../../components/common/FormField';
import {
  createAdminCategory,
  deleteAdminCategory,
  fetchAdminCategories,
  updateAdminCategory,
} from '../../services/adminService';

const EMPTY_FORM = {
  code: '',
  name: '',
  scope_group: '',
  description: '',
  display_order: 0,
  is_active: true,
  is_featured: false,
};

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  async function loadCategories() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminCategories();
      setCategories(data?.categories || []);
    } catch (err) {
      setError(err?.message || 'Unable to load categories.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  }

  function openEdit(cat) {
    setEditingId(cat.id);
    setForm({
      code: cat.code || '',
      name: cat.name || '',
      scope_group: cat.scope_group || '',
      description: cat.description || '',
      display_order: cat.display_order ?? 0,
      is_active: Boolean(cat.is_active),
      is_featured: Boolean(cat.is_featured),
    });
    setFormError('');
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    setSaving(true);
    try {
      if (editingId) {
        await updateAdminCategory(editingId, form);
      } else {
        await createAdminCategory(form);
      }
      setModalOpen(false);
      await loadCategories();
    } catch (err) {
      setFormError(err?.message || 'Failed to save category.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cat) {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    setError('');
    try {
      await deleteAdminCategory(cat.id);
      await loadCategories();
    } catch (err) {
      setError(err?.message || 'Failed to delete category.');
    }
  }

  return (
    <>
      <Helmet>
        <title>Categories | Admin | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-navy">Categories</h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Create, update, activate/deactivate, or remove product categories.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Category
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
              Loading categories…
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-surface-muted text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  <tr>
                    <th className="px-5 py-3">Code</th>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Scope Group</th>
                    <th className="px-5 py-3">Products</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-surface-muted/50">
                      <td className="px-5 py-3 font-mono text-xs text-ink-muted">{cat.code || '—'}</td>
                      <td className="px-5 py-3 font-semibold text-navy">{cat.name}</td>
                      <td className="px-5 py-3 text-ink-secondary">{cat.scope_group || '—'}</td>
                      <td className="px-5 py-3 text-ink-secondary">{cat.product_count ?? 0}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            cat.is_active
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {cat.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(cat)}
                            aria-label={`Edit ${cat.name}`}
                            className="rounded-md p-2 text-steel hover:bg-surface-muted hover:text-navy"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(cat)}
                            aria-label={`Delete ${cat.name}`}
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
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-navy">
                {editingId ? 'Edit Category' : 'Add Category'}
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
              <div className="grid gap-4 sm:grid-cols-3">
                <FormField id="cat-code" label="Code">
                  <input
                    id="cat-code"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    placeholder="CAT11"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                  />
                </FormField>
                <div className="sm:col-span-2">
                  <FormField id="cat-name" label="Category Name" required>
                    <input
                      id="cat-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                    />
                  </FormField>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <FormField id="cat-scope" label="Scope Group">
                    <input
                      id="cat-scope"
                      value={form.scope_group}
                      onChange={(e) => setForm({ ...form, scope_group: e.target.value })}
                      placeholder="Textile machinery spare parts"
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                    />
                  </FormField>
                </div>
                <FormField id="cat-order" label="Display Order">
                  <input
                    id="cat-order"
                    type="number"
                    value={form.display_order}
                    onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                  />
                </FormField>
              </div>

              <FormField id="cat-desc" label="Description (optional)">
                <textarea
                  id="cat-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-navy"
                />
              </FormField>

              <div className="flex flex-wrap gap-6 text-sm text-navy">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  />
                  Active
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                  />
                  Featured on homepage
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={saving}>
                  {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Category'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
