import { CloseIcon } from './icons';

export function BottomSheet({ open, onClose, title, subtitle, children }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(30,25,20,.5)',
        display: 'flex',
        alignItems: 'flex-end',
        zIndex: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="scr"
        style={{
          width: '100%',
          maxHeight: '88%',
          overflowY: 'auto',
          background: '#f4f2ef',
          borderRadius: '26px 26px 0 0',
          boxShadow: '0 -12px 40px rgba(30,25,20,.25)',
          padding: '12px 24px 30px',
        }}
      >
        <div style={{ width: 44, height: 5, borderRadius: 3, background: '#d9cec2', margin: '0 auto 18px' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: subtitle ? 8 : 22 }}>
          <h3 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 26, color: '#2c2926', margin: 0 }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              width: 36,
              height: 36,
              flex: 'none',
              borderRadius: '50%',
              border: 'none',
              background: '#fff',
              color: '#2c2926',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(70,55,42,.08)',
            }}
          >
            <CloseIcon size={17} />
          </button>
        </div>
        {subtitle && (
          <p style={{ fontSize: 12.5, color: '#a1948a', margin: '0 0 18px', lineHeight: 1.5 }}>{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  );
}
