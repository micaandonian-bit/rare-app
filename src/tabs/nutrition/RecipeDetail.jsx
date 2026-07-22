import { ImageSlot } from '../../components/ImageSlot';
import { ChevronLeftIcon, StarIcon } from '../../components/icons';

export function RecipeDetail({ recipe, fav, onToggleFav, onBack }) {
  const macros = [
    { v: recipe.cal, l: 'kcal' },
    { v: `${recipe.p}g`, l: 'Proteína' },
    { v: `${recipe.c}g`, l: 'Carbs' },
    { v: `${recipe.f}g`, l: 'Grasa' },
  ];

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
          padding: '12px 0 10px',
        }}
      >
        <ChevronLeftIcon size={18} />
        <span>Nutrición</span>
      </button>

      <div style={{ height: 210, borderRadius: 20, overflow: 'hidden', margin: '2px 0 18px', boxShadow: '0 10px 26px rgba(70,55,42,.14)' }}>
        <ImageSlot radius={20} label="Foto de la receta" />
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
        <h1 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 30, color: '#2c2926', margin: 0, flex: 1, lineHeight: 1.08 }}>
          {recipe.title}
        </h1>
        <button
          onClick={onToggleFav}
          title="Favorito"
          style={{
            width: 42,
            height: 42,
            flex: 'none',
            borderRadius: '50%',
            border: 'none',
            background: '#fff',
            color: '#c06842',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(70,55,42,.08)',
          }}
        >
          <StarIcon size={21} filled={fav} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 9, marginBottom: 24 }}>
        {macros.map((ms) => (
          <div key={ms.l} style={{ flex: 1, textAlign: 'center', background: 'none', border: '1px solid #d8b79f', borderRadius: 16, padding: '15px 4px' }}>
            <div style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 21, color: '#2c2926', fontVariantNumeric: 'tabular-nums' }}>
              {ms.v}
            </div>
            <div style={{ fontSize: 9, letterSpacing: '.05em', textTransform: 'uppercase', color: '#a1948a', marginTop: 4 }}>{ms.l}</div>
          </div>
        ))}
      </div>

      <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: '0 0 12px' }}>Ingredientes</h4>
      <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 6px 22px rgba(70,55,42,.07)', padding: '6px 0', overflow: 'hidden', marginBottom: 24 }}>
        {recipe.ing.map((ig, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 20px', fontSize: 14, color: '#463f39' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c06842', flex: 'none' }} />
            <span>{ig}</span>
          </div>
        ))}
      </div>

      <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: '0 0 12px' }}>Preparación</h4>
      <div style={{ background: '#fff', borderRadius: 18, boxShadow: '0 6px 22px rgba(70,55,42,.07)', padding: '6px 0', overflow: 'hidden' }}>
        {recipe.prep.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 13, padding: '13px 20px', fontSize: 14, color: '#463f39', lineHeight: 1.5 }}>
            <span
              style={{
                width: 24,
                height: 24,
                flex: 'none',
                borderRadius: '50%',
                background: '#f3e3d9',
                color: '#c06842',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {i + 1}
            </span>
            <span style={{ paddingTop: 1 }}>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
