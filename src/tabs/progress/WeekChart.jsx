export function WeekChart({ bars }) {
  const max = Math.max(...bars.map((b) => b.min)) || 1;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 9, height: 150 }}>
      {bars.map((b, i) => (
        <div
          key={i}
          style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 7 }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: b.today ? '#c06842' : '#b3a89e',
              fontVariantNumeric: 'tabular-nums',
              minHeight: 13,
            }}
          >
            {b.min > 0 ? b.min : ''}
          </span>
          <div
            style={{
              width: '58%',
              height: `${(b.min / max) * 100}%`,
              minHeight: 5,
              borderRadius: 7,
              background: b.today ? '#c06842' : '#e2d7cb',
            }}
          />
          <span style={{ fontSize: 11, color: b.today ? '#7d6a58' : '#a1948a', fontWeight: b.today ? 600 : 400 }}>{b.d}</span>
        </div>
      ))}
    </div>
  );
}
