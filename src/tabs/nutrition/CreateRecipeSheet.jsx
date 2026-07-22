import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { Chip } from '../../components/Chip';
import { MEAL_OPTIONS, RECIPE_TAG_OPTIONS } from '../../data/categories';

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

const MACRO_FIELDS = [
  { key: 'cal', label: 'Calorías', ph: '320' },
  { key: 'p', label: 'Proteína (g)', ph: '20' },
  { key: 'c', label: 'Carbs (g)', ph: '30' },
  { key: 'f', label: 'Grasa (g)', ph: '10' },
  { key: 'fb', label: 'Fibra (g)', ph: '6' },
];

const emptyForm = () => ({
  title: '',
  meal: MEAL_OPTIONS[0],
  cal: '',
  p: '',
  c: '',
  f: '',
  fb: '',
  tags: [],
  ing: '',
  prep: '',
});

export function CreateRecipeSheet({ open, onClose, onSave }) {
  const [rf, setRf] = useState(emptyForm);

  useEffect(() => {
    if (open) setRf(emptyForm());
  }, [open]);

  function toggleTag(t) {
    setRf((s) => ({ ...s, tags: s.tags.includes(t) ? s.tags.filter((x) => x !== t) : [...s.tags, t] }));
  }

  function handleSave() {
    onSave(rf);
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Nueva receta">
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Título</label>
        <input
          value={rf.title}
          onChange={(e) => setRf((s) => ({ ...s, title: e.target.value }))}
          placeholder="Ej. Bowl de avena"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ ...labelStyle, marginBottom: 10 }}>Comida</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {MEAL_OPTIONS.map((m) => (
            <Chip key={m} size="sm" active={rf.meal === m} onClick={() => setRf((s) => ({ ...s, meal: m }))}>
              {m}
            </Chip>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ ...labelStyle, marginBottom: 10 }}>Valores nutricionales</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {MACRO_FIELDS.map((mf) => (
            <div key={mf.key} style={{ flex: '1 1 28%', minWidth: 92 }}>
              <label style={{ display: 'block', fontSize: 10.5, color: '#b3a89e', marginBottom: 5 }}>{mf.label}</label>
              <input
                type="number"
                inputMode="numeric"
                value={rf[mf.key]}
                onChange={(e) => setRf((s) => ({ ...s, [mf.key]: e.target.value }))}
                placeholder={mf.ph}
                style={{ ...inputStyle, padding: '12px 14px', textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ ...labelStyle, marginBottom: 10 }}>Etiquetas (podés elegir varias)</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {RECIPE_TAG_OPTIONS.map((t) => (
            <Chip key={t} size="sm" active={rf.tags.includes(t)} onClick={() => toggleTag(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Ingredientes (uno por línea)</label>
        <textarea
          value={rf.ing}
          onChange={(e) => setRf((s) => ({ ...s, ing: e.target.value }))}
          placeholder={'1 taza de avena\n1 banana\n200 ml de leche\n1 cda de miel'}
          style={{ ...inputStyle, minHeight: 110, resize: 'vertical' }}
        />
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Preparación (un paso por línea)</label>
        <textarea
          value={rf.prep}
          onChange={(e) => setRf((s) => ({ ...s, prep: e.target.value }))}
          placeholder={'Mezclá los secos.\nSumá la leche y la banana pisada.\nCociná 3 min y serví.'}
          style={{ ...inputStyle, minHeight: 110, resize: 'vertical' }}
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
        Guardar receta
      </button>
    </BottomSheet>
  );
}
