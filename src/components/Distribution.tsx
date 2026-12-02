/** Hero illustration: a 40-week pregnancy timeline with fundal-height growth and the main milestones. */
const x0 = 50;
const x1 = 640;
const floor = 250;
const xAt = (week: number) => x0 + ((x1 - x0) * week) / 40;
const grow = (week: number) => 190 * Math.pow(week / 40, 0.85) + (week > 36 ? -(week - 36) * 4 : 0);
const curve = Array.from({ length: 41 }, (_, w) => `${w === 0 ? 'M' : 'L'}${xAt(w).toFixed(1)},${(floor - grow(w)).toFixed(1)}`).join(' ');
const trimesters: [number, number, string][] = [[0, 13, '1st'], [13, 27, '2nd'], [27, 40, '3rd']];
const marks: [number, string][] = [[6, 'Heartbeat'], [19, 'Quickening'], [28, 'Viable'], [38, 'Term']];

export function Distribution() {
  return (
    <svg className="distribution" viewBox="0 0 680 326" style={{ direction: 'ltr' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="timeline-fill" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ffd1e1" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff8fb6" stopOpacity=".08" />
        </linearGradient>
      </defs>
      {trimesters.map(([a, b, name], i) => (
        <g key={name}>
          <rect x={xAt(a) + 2} y="34" width={xAt(b) - xAt(a) - 4} height={floor - 34} rx="14" fill="#ffffff" opacity={i % 2 ? 0.06 : 0.11} />
          <text x={(xAt(a) + xAt(b)) / 2} y="62" textAnchor="middle" fill="#ffe3ee" fontSize="19" fontWeight="700" opacity=".9">{name} trimester</text>
        </g>
      ))}
      <path d={`${curve} L${xAt(40)},${floor} L${xAt(0)},${floor}Z`} fill="url(#timeline-fill)" />
      <path d={curve} fill="none" stroke="#fff3f8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {marks.map(([w, label]) => (
        <g key={label} transform={`translate(${xAt(w)} ${floor - grow(w)})`}>
          <path d={`M0 0V${grow(w)}`} stroke="#ffd9e8" strokeWidth="1.5" strokeDasharray="5 5" opacity=".7" />
          <circle r="7.5" fill="#ff9cc0" stroke="#fff" strokeWidth="2.5" />
          <text y={w >= 36 ? 30 : -16} x={w >= 36 ? -14 : 0} textAnchor="middle" fill="#fff0f6" fontSize="17" fontWeight="600">{label}</text>
        </g>
      ))}
      <path d={`M${x0} ${floor}H${x1 + 12}`} stroke="#ffe3ee" strokeWidth="2.2" />
      <g fill="#ffe3ee" fontSize="17" textAnchor="middle">
        {[0, 10, 20, 30, 40].map((w) => (
          <g key={w} transform={`translate(${xAt(w)} ${floor})`}>
            <path d="M0-4v9" stroke="#ffe3ee" strokeWidth="1.5" />
            <text y="28">{w}</text>
          </g>
        ))}
        <text x={x1 + 8} y={floor + 52} textAnchor="end" fontSize="15" opacity=".8">weeks</text>
      </g>
    </svg>
  );
}
