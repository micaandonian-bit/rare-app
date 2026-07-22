export function ScreenHeader({ title, action, marginBottom = 22 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', margin: `12px 0 ${marginBottom}px` }}>
      <div>
        <div style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, color: '#c06842', fontSize: 19, letterSpacing: '.01em' }}>
          RARE
        </div>
        <h1 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 42, color: '#2c2926', margin: 0, lineHeight: 1 }}>
          {title}
        </h1>
      </div>
      {action}
    </div>
  );
}

export function RoundIconButton({ onClick, title, children, variant = 'white' }) {
  const isAccent = variant === 'accent';
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: 44,
        height: 44,
        flex: 'none',
        borderRadius: '50%',
        border: 'none',
        background: isAccent ? '#c06842' : '#fff',
        color: isAccent ? '#fff' : '#2c2926',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: isAccent ? '0 6px 16px rgba(192,104,66,.35)' : '0 4px 14px rgba(70,55,42,.08)',
      }}
    >
      {children}
    </button>
  );
}
