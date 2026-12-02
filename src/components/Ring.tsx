/** Small circular progress indicator (0-100). */
export function Ring({ value, label }: { value: number; label: string }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <svg className="ring" viewBox="0 0 44 44" role="img" aria-label={label}>
      <circle cx="22" cy="22" r={r} fill="none" strokeWidth="4.5" className="ring-track" />
      <circle cx="22" cy="22" r={r} fill="none" strokeWidth="4.5" strokeLinecap="round" className="ring-bar"
        strokeDasharray={`${(c * v) / 100} ${c}`} transform="rotate(-90 22 22)" />
      <text x="22" y="26" textAnchor="middle" className="ring-text">{Math.round(v)}</text>
    </svg>
  );
}
