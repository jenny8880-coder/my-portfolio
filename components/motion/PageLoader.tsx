// The very first thing visitors see, before the page is ready. Plain CSS, so it moves right away.
const WAVES = [0, 1, 2, 3, 4];

export default function PageLoader() {
  return (
    <div className="page-loader" role="progressbar" aria-label="Loading">
      <svg viewBox="0 0 240 80" width="240" height="80" fill="none" aria-hidden="true">
        {WAVES.map((i) => (
          <path
            key={i}
            className="page-loader-line"
            style={{ animationDelay: `${i * 0.09}s` }}
            pathLength={1}
            stroke={`color-mix(in srgb, #5C63D8 ${100 - i * 25}%, #D678B2)`}
            strokeWidth={1.75}
            strokeLinecap="round"
            d={`M6 40C46 ${4 + i * 18} 82 ${4 + i * 18} 120 40S194 ${76 - i * 18} 234 40`}
          />
        ))}
      </svg>
    </div>
  );
}
