import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FolderKanban, Settings, ArrowRight, Loader2 } from 'lucide-react';
import { fetchAdminOverview } from '../../services/adminService';

export function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchAdminOverview()
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err?.message || 'Unable to load dashboard overview.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-ink-secondary">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading overview…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        {error}
      </div>
    );
  }

  const stats = data?.stats || {};

  const cards = [
    {
      label: 'Product List',
      value: stats.total_categories ?? 0,
      sub: `${stats.active_categories ?? 0} visible on site`,
      icon: FolderKanban,
      to: '/admin/categories',
    },
    {
      label: 'Contact Details',
      value: 'Manage',
      sub: 'Phone, WhatsApp, email & map',
      icon: Settings,
      to: '/admin/settings',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard Overview | Admin | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-bold text-navy">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage your public product list (Blow Room, Carding, Simplex, etc.) and contact details.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-card transition-colors hover:border-steel"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-steel">
                    {card.label}
                  </span>
                  <Icon className="h-4 w-4 text-navy" aria-hidden="true" />
                </div>
                <p className="mt-3 text-3xl font-bold text-navy">{card.value}</p>
                <p className="mt-1 flex items-center justify-between text-xs text-ink-muted">
                  <span>{card.sub}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
