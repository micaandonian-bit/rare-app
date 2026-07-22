import { useState } from 'react';
import { ChevronLeftIcon, ClockIcon, MoreVerticalIcon, TrashIcon, TrainIcon } from '../../components/icons';

export function TrainingDetail({ workout, cat, onBack, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          background: 'none',
          border: 'none',
          color: '#c06842',
          fontSize: 13,
          fontWeight: 500,
          cursor: 'pointer',
          padding: '12px 0 6px',
        }}
      >
        <ChevronLeftIcon size={18} />
        <span>{cat}</span>
      </button>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, margin: '6px 0 22px', position: 'relative' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 32, color: '#2c2926', margin: '0 0 10px', lineHeight: 1.05 }}>
            {workout.name}
          </h1>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 13px',
              borderRadius: 999,
              background: '#ece3da',
              color: '#7d6a58',
              fontSize: 12,
              fontWeight: 500,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <ClockIcon size={13} strokeWidth={1.8} />
            {workout.dur} min
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((v) => !v);
          }}
          title="Opciones"
          style={{
            width: 40,
            height: 40,
            flex: 'none',
            borderRadius: '50%',
            border: 'none',
            background: '#fff',
            color: '#2c2926',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(70,55,42,.08)',
          }}
        >
          <MoreVerticalIcon size={18} />
        </button>
        {menuOpen && (
          <div
            style={{
              position: 'absolute',
              top: 46,
              right: 0,
              zIndex: 10,
              background: '#fff',
              borderRadius: 14,
              boxShadow: '0 12px 30px rgba(70,55,42,.18)',
              padding: 6,
              minWidth: 180,
            }}
          >
            <button
              onClick={() => {
                setMenuOpen(false);
                onDelete();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '11px 13px',
                border: 'none',
                background: 'none',
                borderRadius: 10,
                color: '#b0553f',
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <TrashIcon size={16} strokeWidth={1.8} />
              Eliminar rutina
            </button>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {workout.groups.map((g, gi) => (
          <div key={gi} style={{ background: '#fff', borderRadius: 18, boxShadow: '0 6px 22px rgba(70,55,42,.07)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '18px 18px 14px' }}>
              <span style={{ color: '#c06842', display: 'flex' }}>
                <TrainIcon size={18} strokeWidth={1.7} />
              </span>
              <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: 0 }}>{g.t}</h4>
            </div>
            {g.items.map((it, ii) => (
              <div
                key={ii}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderTop: '1px solid rgba(44,41,38,.06)' }}
              >
                <span style={{ flex: 1, fontSize: 14, color: '#463f39' }}>{it[0]}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: '#f4f2ef',
                    color: '#7d6a58',
                    fontSize: 12,
                    fontWeight: 500,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {it[1]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
