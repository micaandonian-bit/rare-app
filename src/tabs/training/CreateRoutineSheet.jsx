import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Chip } from '../../components/Chip';
import { CATEGORIES, MUSCLE_OPTIONS } from '../../data/categories';

const inputStyle = {
  width: '100%',
  background: '#fff',
  border: 'none',
  borderRadius: 13,
  padding: '14px 16px',
  fontSize: 14,
  color: '#2c2926',
  outline: 'none',
  boxShadow: '0 3px 12px rgba(70,55,42,.05)',
};

const labelStyle = { display: 'block', fontSize: 12, fontWeight: 500, color: '#a1948a', marginBottom: 8 };

const emptyForm = (cat) => ({ title: '', cat, muscles: [], dur: '', ex: '' });

export function CreateRoutineSheet({ open, onClose, defaultCat, onSave }) {
  const [nf, setNf] = useState(() => emptyForm(defaultCat));

  useEffect(() => {
    if (open) setNf(emptyForm(defaultCat));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function toggleMuscle(m) {
    setNf((s) => ({ ...s, muscles: s.muscles.includes(m) ? s.muscles.filter((x) => x !== m) : [...s.muscles, m] }));
  }

  function handleSave() {
    onSave(nf);
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Nueva rutina">
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Título</label>
        <input
          value={nf.title}
          onChange={(e) => setNf((s) => ({ ...s, title: e.target.value }))}
          placeholder="Ej. Pierna pesada"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ ...labelStyle, marginBottom: 10 }}>Categoría</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => (
            <Chip key={c} size="sm" active={nf.cat === c} onClick={() => setNf((s) => ({ ...s, cat: c }))}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ ...labelStyle, marginBottom: 10 }}>Músculos (podés elegir varios)</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {MUSCLE_OPTIONS.map((m) => (
            <Chip key={m} size="sm" active={nf.muscles.includes(m)} onClick={() => toggleMuscle(m)}>
              {m}
            </Chip>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Tiempo estimado (min)</label>
        <input
          type="number"
          inputMode="numeric"
          value={nf.dur}
          onChange={(e) => setNf((s) => ({ ...s, dur: e.target.value }))}
          placeholder="45"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Ejercicios (uno por línea — &quot;nombre, series x reps&quot;)</label>
        <textarea
          value={nf.ex}
          onChange={(e) => setNf((s) => ({ ...s, ex: e.target.value }))}
          placeholder={'Sentadilla, 8 x 5\nPrensa, 12 x 4\nZancadas, 10 x 3'}
          style={{ ...inputStyle, minHeight: 120, resize: 'vertical' }}
        />
      </div>

      <button
        onClick={handleSave}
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
        Guardar rutina
      </button>
    </BottomSheet>
  );
}
