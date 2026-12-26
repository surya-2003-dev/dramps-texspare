/**
 * Renders verified technical specifications ONLY when supplied by the business (FR-05).
 * Accepts either a JSON object string, JSON array of { label, value } / [label, value],
 * line-separated "Key: Value" text, or plain text fallback.
 */
function parseSpecifications(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      const rows = parsed
        .map((item) => {
          if (Array.isArray(item) && item.length >= 2) {
            return { label: String(item[0]).trim(), value: String(item[1]).trim() };
          }
          if (item && typeof item === 'object' && 'label' in item && 'value' in item) {
            return { label: String(item.label).trim(), value: String(item.value).trim() };
          }
          return null;
        })
        .filter((row) => row && row.label && row.value);
      if (rows.length > 0) return { type: 'table', rows };
    } else if (parsed && typeof parsed === 'object') {
      const rows = Object.entries(parsed)
        .filter(([k, v]) => k && v !== null && v !== undefined && String(v).trim() !== '')
        .map(([k, v]) => ({ label: String(k).trim(), value: String(v).trim() }));
      if (rows.length > 0) return { type: 'table', rows };
    }
  } catch {
    // Not JSON — fall through to line-based parsing.
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length > 0 && lines.every((l) => l.includes(':'))) {
    const rows = lines
      .map((line) => {
        const idx = line.indexOf(':');
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim(),
        };
      })
      .filter((r) => r.label && r.value);
    if (rows.length > 0) return { type: 'table', rows };
  }

  return { type: 'text', text: trimmed };
}

export function SpecificationsTable({ specifications }) {
  const parsed = parseSpecifications(specifications);
  if (!parsed) return null;

  return (
    <section aria-labelledby="specs-heading" className="mt-10 rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-surface-muted px-5 py-3.5">
        <h2 id="specs-heading" className="text-sm font-semibold uppercase tracking-wider text-navy">
          Verified Technical Specifications
        </h2>
      </div>

      {parsed.type === 'table' ? (
        <dl className="divide-y divide-slate-200">
          {parsed.rows.map((row, idx) => (
            <div
              key={`${row.label}-${idx}`}
              className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-3 sm:gap-4"
            >
              <dt className="font-medium text-ink-secondary">{row.label}</dt>
              <dd className="font-medium text-navy sm:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="whitespace-pre-line px-5 py-4 text-sm leading-relaxed text-ink-secondary">
          {parsed.text}
        </div>
      )}
    </section>
  );
}
