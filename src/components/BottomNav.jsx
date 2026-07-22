import { TrainIcon, ProgressIcon, UtensilsIcon } from './icons';

const ACC = '#c06842';
const MUT = '#b3a89e';

function NavButton({ active, onClick, Icon, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 5,
        fontSize: 11,
        fontWeight: 500,
        color: active ? ACC : MUT,
      }}
    >
      <Icon size={23} />
      <span>{label}</span>
    </button>
  );
}

export function BottomNav({ tab, setTab }) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 84,
          background: '#fff',
          borderTop: '1px solid rgba(44,41,38,.06)',
          display: 'flex',
          padding: '10px 22px 20px',
          boxShadow: '0 -6px 20px rgba(70,55,42,.05)',
        }}
      >
        <NavButton active={tab === 'train'} onClick={() => setTab('train')} Icon={TrainIcon} label="Entreno" />
        <NavButton active={tab === 'progress'} onClick={() => setTab('progress')} Icon={ProgressIcon} label="Progreso" />
        <NavButton active={tab === 'nutrition'} onClick={() => setTab('nutrition')} Icon={UtensilsIcon} label="Nutrición" />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 132,
          height: 5,
          borderRadius: 3,
          background: '#2c2926',
          opacity: 0.35,
        }}
      />
    </>
  );
}
