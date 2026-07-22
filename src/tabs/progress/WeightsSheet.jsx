import { useEffect, useState } from 'react';
import { BottomSheet } from '../../components/BottomSheet';
import { PlusIcon, CloseIcon } from '../../components/icons';

const cellInput = {
  background: '#fff',
  border: 'none',
  borderRadius: 12,
  padding: '13px 15px',
  fontSize: 14,
  color: '#2c2926',
  outline: 'none',
  boxShadow: '0 3px 12px rgba(70,55,42,.05)',
};

function draftFromWeights(weights) {
  return weights.map((w) => ({ id: w.id, name: w.name, kg: String(w.kg), prev: w.prev }));
}

let seq = 0;

export function WeightsSheet({ open, onClose, weights, onSave }) {
  const [draft, setDraft] = useState(() => draftFromWeights(weights));

  useEffect(() => {
    if (open) setDraft(draftFromWeights(weights));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function addRow() {
    setDraft((d) => [...d, { id: `w-new-${seq++}`, name: '', kg: '', prev: null }]);
  }
  function setCell(i, key, value) {
    setDraft((d) => d.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)));
  }
  function removeRow(i) {
    setDraft((d) => d.filter((_, idx) => idx !== i));
  }
  function handleSave() {
    onSave(draft);
    onClose();
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Registro de pesos"
      subtitle="Cargá tu RM por ejercicio. Al actualizar un peso, el cambio aparece como +/- en la lista."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 9, padding: '0 4px' }}>
          <span style={{ flex: 1, fontSize: 11, fontWeight: 500, color: '#a1948a' }}>Ejercicio</span>
          <span style={{ width: 84, fontSize: 11, fontWeight: 500, color: '#a1948a' }}>Peso (kg)</span>
          <span style={{ width: 34 }} />
        </div>

        {draft.map((row, i) => (
          <div key={row.id} style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
            <input
              value={row.name}
              onChange={(e) => setCell(i, 'name', e.target.value)}
              placeholder="Ej. Sentadilla"
              style={{ ...cellInput, flex: 1, minWidth: 0 }}
            />
            <input
              value={row.kg}
              onChange={(e) => setCell(i, 'kg', e.target.value)}
              type="number"
              inputMode="numeric"
              placeholder="100"
              style={{ ...cellInput, width: 84, padding: '13px 12px', textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}
            />
            <button
              onClick={() => removeRow(i)}
              style={{
                width: 34,
                height: 34,
                flex: 'none',
                borderRadius: 10,
                border: 'none',
                background: '#fff',
                color: '#b0553f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 3px 12px rgba(70,55,42,.05)',
              }}
            >
              <CloseIcon size={15} />
            </button>
          </div>
        ))}

        {draft.length === 0 && (
          <div style={{ textAlign: 'center', fontSize: 13, color: '#b3a89e', padding: '14px 0' }}>Añadí tu primer ejercicio 👇</div>
        )}
      </div>

      <button
        onClick={addRow}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7,
          padding: 13,
          borderRadius: 13,
          border: '1.5px dashed #c3b4a6',
          background: 'none',
          color: '#c06842',
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          marginBottom: 22,
        }}
      >
        <PlusIcon size={17} strokeWidth={2} />
        Añadir ejercicio
      </button>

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
        Guardar
      </button>
    </BottomSheet>
  );
}
