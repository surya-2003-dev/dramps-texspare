const STATUS_STYLES = {
  New: 'bg-blue-50 text-blue-800 border-blue-200',
  'In Progress': 'bg-amber-50 text-amber-800 border-amber-200',
  Responded: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Closed;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style}`}>
      {status}
    </span>
  );
}
