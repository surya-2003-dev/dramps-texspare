import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { Eye, X, Loader2 } from 'lucide-react';
import { StatusBadge } from '../../components/admin/StatusBadge';
import { Pagination } from '../../components/common/Pagination';
import {
  fetchAdminEnquiries,
  updateAdminEnquiryStatus,
} from '../../services/adminService';

const STATUSES = ['New', 'In Progress', 'Responded', 'Closed'];

export function AdminEnquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get('status') || '';
  const page = Math.max(parseInt(searchParams.get('page') || '1', 10) || 1, 1);

  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  async function loadEnquiries() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminEnquiries({ status: statusFilter, page });
      setEnquiries(data?.enquiries || []);
      setPagination(data?.pagination || { page: 1, pages: 0, total: 0 });
    } catch (err) {
      setError(err?.message || 'Unable to load enquiries.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, page]);

  async function handleStatusChange(enquiryId, newStatus) {
    setUpdatingStatus(true);
    setError('');
    try {
      const res = await updateAdminEnquiryStatus(enquiryId, newStatus);
      const updated = res?.enquiry;
      if (updated) {
        setEnquiries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
        if (selected?.id === updated.id) setSelected(updated);
      }
    } catch (err) {
      setError(err?.message || 'Failed to update status.');
    } finally {
      setUpdatingStatus(false);
    }
  }

  function handleFilterStatus(status) {
    const next = new URLSearchParams();
    if (status) next.set('status', status);
    setSearchParams(next);
  }

  return (
    <>
      <Helmet>
        <title>Enquiries | Admin | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-bold text-navy">Customer Enquiries</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review incoming quotation requests and update their status.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleFilterStatus('')}
            className={`min-h-[36px] rounded-md border px-3 py-1 text-xs font-semibold ${
              statusFilter === ''
                ? 'border-navy bg-navy text-white'
                : 'border-slate-300 bg-white text-ink-secondary hover:text-navy'
            }`}
          >
            All
          </button>
          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => handleFilterStatus(st)}
              className={`min-h-[36px] rounded-md border px-3 py-1 text-xs font-semibold ${
                statusFilter === st
                  ? 'border-navy bg-navy text-white'
                  : 'border-slate-300 bg-white text-ink-secondary hover:text-navy'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
          {loading ? (
            <div className="flex items-center gap-2 px-5 py-8 text-sm text-ink-secondary">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading enquiries…
            </div>
          ) : enquiries.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-ink-muted">
              No enquiries found{statusFilter ? ` with status "${statusFilter}"` : ''}.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-surface-muted text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  <tr>
                    <th className="px-5 py-3">Ref</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Subject</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-surface-muted/50">
                      <td className="px-5 py-3 font-mono text-xs text-ink-muted">
                        ENQ-{String(enq.id).padStart(4, '0')}
                      </td>
                      <td className="px-5 py-3">
                        <div className="font-semibold text-navy">{enq.customer_name}</div>
                        <div className="text-xs text-ink-muted">{enq.email}</div>
                      </td>
                      <td className="px-5 py-3 text-ink-secondary">{enq.subject}</td>
                      <td className="px-5 py-3">
                        <StatusBadge status={enq.status} />
                      </td>
                      <td className="px-5 py-3 text-xs text-ink-muted">
                        {enq.created_at ? new Date(enq.created_at).toLocaleDateString() : '—'}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelected(enq)}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-steel hover:bg-surface-muted hover:text-navy"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <Pagination
          page={pagination.page}
          pages={pagination.pages}
          onPageChange={(nextPage) => {
            const next = new URLSearchParams(searchParams);
            next.set('page', String(nextPage));
            setSearchParams(next);
          }}
        />
      </div>

      {/* Enquiry Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-xl rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="font-mono text-xs text-ink-muted">
                  ENQ-{String(selected.id).padStart(4, '0')}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-navy">{selected.subject}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface-muted"
                aria-label="Close detail modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase text-steel">Customer</dt>
                <dd className="mt-0.5 font-medium text-navy">{selected.customer_name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-steel">Phone</dt>
                <dd className="mt-0.5 text-navy">{selected.phone}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-steel">Email</dt>
                <dd className="mt-0.5 text-navy">{selected.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-steel">Product of Interest</dt>
                <dd className="mt-0.5 text-navy">{selected.product_name || 'General enquiry'}</dd>
              </div>
            </dl>

            <div className="mt-4 rounded-md border border-slate-200 bg-surface-muted/60 p-4">
              <p className="text-xs font-semibold uppercase text-steel">Message</p>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-secondary">
                {selected.message}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <label htmlFor="enquiry-status-select" className="text-xs font-semibold uppercase text-steel">
                  Status:
                </label>
                <select
                  id="enquiry-status-select"
                  value={selected.status}
                  disabled={updatingStatus}
                  onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-navy"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <StatusBadge status={selected.status} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
