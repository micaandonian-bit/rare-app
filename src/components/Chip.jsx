const SIZES = {
  lg: { padding: '10px 18px', fontSize: 13 },
  sm: { padding: '8px 14px', fontSize: 12 },
};

export function Chip({ active, onClick, size = 'lg', children }) {
  const s = SIZES[size];
  return (
    <button
      onClick={onClick}
      style={{
        flex: 'none',
        padding: s.padding,
        borderRadius: 999,
        fontFamily: 'Poppins,sans-serif',
        fontSize: s.fontSize,
        fontWeight: 500,
        cursor: 'pointer',
        border: active ? '1px solid #c06842' : '1px solid rgba(44,41,38,.12)',
        background: active ? '#c06842' : '#fff',
        color: active ? '#fff' : '#7d6a58',
      }}
    >
      {children}
    </button>
  );
}

export function Tag({ children, fontSize = 12, padding = '6px 13px' }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding,
        borderRadius: 999,
        background: '#ece3da',
        color: '#7d6a58',
        fontSize,
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}
