import { ScreenHeader } from '../../components/ScreenHeader';
import { SettingsIcon, FlameIcon, ClockIcon, CheckIcon, PencilIcon, TrendIcon, SearchOffIcon, PlusIcon } from '../../components/icons';
import { WeekChart } from './WeekChart';

const WEEK_MINUTES = [
  { d: 'L', min: 45 },
  { d: 'M', min: 60 },
  { d: 'X', min: 20 },
  { d: 'J', min: 50 },
  { d: 'V', min: 35 },
  { d: 'S', min: 65, today: true },
  { d: 'D', min: 0 },
];

const MONTH = [
  { label: 'Entrenamientos', val: '18' },
  { label: 'Tiempo total', val: '12h 30min' },
  { label: 'Mejor racha', val: '7 días' },
];

const cardStyle = { background: '#fff', borderRadius: 18, boxShadow: '0 6px 22px rgba(70,55,42,.07)' };

function StatCard({ Icon, value, label }) {
  return (
    <div style={{ ...cardStyle, flex: 1, padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 9, alignItems: 'flex-start' }}>
      <span style={{ color: '#c06842', display: 'flex' }}>
        <Icon size={22} />
      </span>
      <span style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 28, lineHeight: 1, color: '#2c2926', fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </span>
      <span style={{ fontSize: 9.5, letterSpacing: '.06em', textTransform: 'uppercase', color: '#a1948a' }}>{label}</span>
    </div>
  );
}

export function ProgressTab({ weights, onOpenWeights }) {
  const weekTotal = WEEK_MINUTES.reduce((n, b) => n + b.min, 0);
  const weekTotalLabel = `${Math.floor(weekTotal / 60)}h ${weekTotal % 60}min`;

  const weightRows = weights.map((w) => {
    let delta = null;
    if (w.prev != null) {
      const df = Number(w.kg) - Number(w.prev);
      if (df > 0) delta = `+${df}`;
      else if (df < 0) delta = `${df}`;
    }
    return { ...w, delta };
  });

  return (
    <div>
      <ScreenHeader
        title="Progreso"
        action={
          <button
            style={{
              width: 44,
              height: 44,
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
            <SettingsIcon size={19} />
          </button>
        }
      />

      <div style={{ display: 'flex', gap: 11, marginBottom: 16 }}>
        <StatCard Icon={FlameIcon} value="12" label="Días de racha" />
        <StatCard Icon={ClockIcon} value="340" label="Min. totales" />
        <StatCard Icon={CheckIcon} value="24" label="Rutinas OK" />
      </div>

      <div style={{ ...cardStyle, padding: 20, marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: 0 }}>Actividad semanal</h4>
            <div style={{ fontSize: 11, color: '#a1948a', marginTop: 2 }}>Minutos entrenados por día</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 20, color: '#c06842', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
              {weekTotalLabel}
            </div>
            <div style={{ fontSize: 10, letterSpacing: '.04em', textTransform: 'uppercase', color: '#a1948a', marginTop: 3 }}>Esta semana</div>
          </div>
        </div>
        <WeekChart bars={WEEK_MINUTES} />
      </div>

      <div style={{ ...cardStyle, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px 14px' }}>
          <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: 0 }}>Registro de pesos</h4>
          <button onClick={onOpenWeights} style={{ background: 'none', border: 'none', color: '#c06842', cursor: 'pointer', display: 'flex', padding: 2 }}>
            <PencilIcon size={17} />
          </button>
        </div>

        {weightRows.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12, padding: '18px 20px 28px' }}>
            <span style={{ color: '#c3b4a6', display: 'flex' }}>
              <SearchOffIcon size={34} />
            </span>
            <div style={{ fontSize: 13.5, color: '#a1948a', lineHeight: 1.5, maxWidth: 220 }}>
              Todavía no cargaste pesos.
              <br />
              Sumá tus ejercicios y su RM para seguir tu progreso.
            </div>
            <button
              onClick={onOpenWeights}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '11px 20px',
                borderRadius: 999,
                border: '1px solid #c06842',
                background: 'none',
                color: '#c06842',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <PlusIcon size={16} strokeWidth={2} />
              Agregar ejercicio
            </button>
          </div>
        ) : (
          <div>
            {weightRows.map((wt) => (
              <div key={wt.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderTop: '1px solid rgba(44,41,38,.06)' }}>
                <span style={{ color: '#c06842', display: 'flex' }}>
                  <TrendIcon size={16} />
                </span>
                <span style={{ flex: 1, fontSize: 14, color: '#463f39' }}>{wt.name}</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#2c2926', fontVariantNumeric: 'tabular-nums' }}>{wt.kg} kg</span>
                {wt.delta != null && (
                  <span
                    style={{
                      minWidth: 48,
                      textAlign: 'center',
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: '#e7efe4',
                      color: '#5f7d54',
                      fontSize: 12,
                      fontWeight: 500,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {wt.delta}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ ...cardStyle, padding: '8px 20px 16px' }}>
        <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: 16, color: '#2c2926', margin: '16px 0 4px' }}>Resumen del mes</h4>
        {MONTH.map((m) => (
          <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0', borderTop: '1px solid rgba(44,41,38,.06)', fontSize: 14 }}>
            <span style={{ color: '#a1948a' }}>{m.label}</span>
            <span style={{ fontWeight: 500, color: '#2c2926', fontVariantNumeric: 'tabular-nums' }}>{m.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
