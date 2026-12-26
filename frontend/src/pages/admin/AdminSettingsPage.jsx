import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Loader2, Save } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { fetchAdminSettings, updateAdminSettings } from '../../services/adminService';

export function AdminSettingsPage() {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAdminSettings()
      .then((res) => {
        if (active) setSettings(res?.settings || []);
      })
      .catch((err) => {
        if (active) setError(err?.message || 'Unable to load settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function updateItem(key, patch) {
    setSavedNotice(false);
    setSettings((prev) =>
      prev.map((item) => (item.key === key ? { ...item, ...patch } : item))
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSavedNotice(false);
    try {
      const payload = settings.map(({ key, value, is_verified }) => ({
        key,
        value,
        is_verified,
      }));
      const res = await updateAdminSettings(payload);
      setSettings(res?.settings || settings);
      setSavedNotice(true);
    } catch (err) {
      setError(err?.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Settings | Admin | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-navy">Company Contact Settings</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Public contact details (telephone, email, WhatsApp link, map embed) are only published
          when marked as <strong>Verified</strong>.
        </p>

        {error && (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {savedNotice && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Settings saved successfully.
          </div>
        )}

        {loading ? (
          <div className="mt-6 flex items-center gap-2 text-sm text-ink-secondary">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading settings…
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-lg border border-slate-200 bg-white p-6 shadow-card">
            {settings.map((item) => (
              <div key={item.key} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor={`setting-${item.key}`} className="text-sm font-semibold text-navy">
                    {item.label}
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary">
                    <input
                      type="checkbox"
                      checked={Boolean(item.is_verified)}
                      onChange={(e) => updateItem(item.key, { is_verified: e.target.checked })}
                    />
                    Verified for public display
                  </label>
                </div>
                <input
                  id={`setting-${item.key}`}
                  type="text"
                  value={item.value || ''}
                  onChange={(e) => updateItem(item.key, { value: e.target.value })}
                  placeholder="Not configured yet"
                  className="mt-2 w-full rounded-md border border-slate-300 px-3.5 py-2 text-sm text-navy focus:border-steel focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>
            ))}

            <div className="pt-2">
              <Button type="submit" variant="primary" disabled={saving}>
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? 'Saving…' : 'Save Settings'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
