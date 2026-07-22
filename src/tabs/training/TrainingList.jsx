import { CATEGORIES } from '../../data/categories';
import { Chip, Tag } from '../../components/Chip';
import { ScreenHeader, RoundIconButton } from '../../components/ScreenHeader';
import { ClockIcon, PlusIcon, ChevronRightIcon } from '../../components/icons';

export function TrainingList({ cat, setCat, workouts, onOpenWorkout, onCreate }) {
  const list = workouts.filter((w) => w.cat === cat);

  return (
    <div>
      <ScreenHeader
        title="Entreno"
        action={
          <RoundIconButton title="Crear mi rutina" variant="accent" onClick={onCreate}>
            <PlusIcon size={21} />
          </RoundIconButton>
        }
      />

      <div className="scr" style={{ display: 'flex', gap: 9, overflowX: 'auto', margin: '0 -22px 24px', padding: '0 22px 4px' }}>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={c === cat} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#c06842' }}>
          {cat}
        </div>
        <span style={{ fontSize: 12, color: '#a1948a' }}>{list.length} rutinas</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {list.map((w) => {
          const exCount = w.groups.reduce((n, g) => n + g.items.length, 0);
          return (
            <div
              key={w.id}
              onClick={() => onOpenWorkout(w.id)}
              style={{
                background: '#fff',
                borderRadius: 18,
                boxShadow: '0 6px 22px rgba(70,55,42,.07)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
                padding: '16px 18px',
              }}
            >
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div>
                  <div style={{ fontSize: 16.5, fontWeight: 600, color: '#2c2926', lineHeight: 1.25 }}>{w.name}</div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: 12,
                      color: '#a1948a',
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                      marginTop: 5,
                    }}
                  >
                    <ClockIcon size={13.5} strokeWidth={1.8} />
                    <span>{w.dur} min</span>
                    <span style={{ color: '#d3c6ba' }}>·</span>
                    <span>{exCount} ejercicios</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {w.tags.map((t) => (
                    <Tag key={t} fontSize={11.5} padding="5px 12px">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
              <span
                style={{
                  width: 30,
                  height: 30,
                  flex: 'none',
                  borderRadius: '50%',
                  background: '#f4f2ef',
                  color: '#c06842',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRightIcon size={17} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
