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
    <nav
      style={{
        flex: 'none',
        background: '#fff',
        borderTop: '1px solid rgba(44,41,38,.06)',
        display: 'flex',
        padding: '10px 22px calc(12px + env(safe-area-inset-bottom))',
        boxShadow: '0 -6px 20px rgba(70,55,42,.05)',
      }}
    >
      <NavButton active={tab === 'train'} onClick={() => setTab('train')} Icon={TrainIcon} label="Entreno" />
      <NavButton active={tab === 'progress'} onClick={() => setTab('progress')} Icon={ProgressIcon} label="Progreso" />
      <NavButton active={tab === 'nutrition'} onClick={() => setTab('nutrition')} Icon={UtensilsIcon} label="Nutrición" />
    </nav>
  );
}
