import { BottomSheet } from '../../components/BottomSheet';
import { FILTER_OPTIONS } from '../../data/categories';
import { CheckIcon } from '../../components/icons';

export function FiltersSheet({ open, onClose, filters, onToggle, onSave }) {
  return (
    <BottomSheet open={open} onClose={onClose} title="Filtros" subtitle="Combiná los que quieras — se aplican todos juntos.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {FILTER_OPTIONS.map((f) => {
          const on = !!filters[f];
          return (
            <div
              key={f}
              onClick={() => onToggle(f)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 13,
                background: '#fff',
                borderRadius: 14,
                padding: '15px 16px',
                cursor: 'pointer',
                boxShadow: '0 3px 12px rgba(70,55,42,.05)',
              }}
            >
              {on ? (
                <span
                  style={{
                    width: 23,
                    height: 23,
                    flex: 'none',
                    borderRadius: 7,
                    background: '#c06842',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckIcon size={14} />
                </span>
              ) : (
                <span style={{ width: 23, height: 23, flex: 'none', borderRadius: 7, border: '1.6px solid #d3c6ba' }} />
              )}
              <span style={{ flex: 1, fontSize: 14.5, color: '#2c2926' }}>{f}</span>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => {
          onSave();
          onClose();
        }}
        style={{
          width: '100%',
          padding: 16,
          borderRadius: 999,
          border: 'none',
          background: '#c06842',
          color: '#fff',
          fontWeight: 600,
          fontSize: 15,
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(192,104,66,.32)',
        }}
      >
        Guardar filtros
      </button>
    </BottomSheet>
  );
}
