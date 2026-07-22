const Base = ({ size = 18, strokeWidth = 1.8, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {children}
  </svg>
);

export const SignalIcon = ({ size = 18 }) => (
  <svg width={size} height={(size * 13) / 18} viewBox="0 0 18 13" fill="currentColor">
    <rect x="0" y="9" width="3" height="4" rx="1" />
    <rect x="5" y="6" width="3" height="7" rx="1" />
    <rect x="10" y="3" width="3" height="10" rx="1" />
    <rect x="15" y="0" width="3" height="13" rx="1" />
  </svg>
);

export const WifiIcon = ({ size = 17 }) => (
  <Base size={size} strokeWidth={2}>
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M12 20h.01" />
  </Base>
);

export const BatteryIcon = ({ size = 24 }) => (
  <svg width={size} height={(size * 13) / 24} viewBox="0 0 24 13" fill="none">
    <rect x="0.5" y="0.5" width="20" height="12" rx="3" stroke="currentColor" opacity="0.4" />
    <rect x="2" y="2" width="16" height="9" rx="1.5" fill="currentColor" />
    <rect x="21.5" y="4" width="2" height="5" rx="1" fill="currentColor" opacity="0.5" />
  </svg>
);

export const PlusIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Base>
);

export const ClockIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Base>
);

export const ChevronRightIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <path d="m9 18 6-6-6-6" />
  </Base>
);

export const ChevronLeftIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <path d="m15 18-6-6 6-6" />
  </Base>
);

export const TrainIcon = (p) => (
  <Base strokeWidth={1.7} {...p}>
    <path d="m6.5 6.5 11 11" />
    <path d="m21 21-1-1" />
    <path d="m3 3 1 1" />
    <path d="m18 22 4-4" />
    <path d="m2 6 4-4" />
    <path d="m3 10 7-7" />
    <path d="m14 21 7-7" />
  </Base>
);

export const ProgressIcon = (p) => (
  <Base strokeWidth={1.7} {...p}>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </Base>
);

export const UtensilsIcon = (p) => (
  <Base strokeWidth={1.7} {...p}>
    <path d="M5 3v3.5a2 2 0 0 0 4 0V3" />
    <path d="M7 3.5V21" />
    <path d="M17 3c-1.6 0-2.7 2.4-2.7 5.3 0 2.4 1.1 3.9 2.7 4.1V21" />
  </Base>
);

export const MoreVerticalIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="19" r="1" />
  </Base>
);

export const TrashIcon = (p) => (
  <Base strokeWidth={1.8} {...p}>
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </Base>
);

export const SettingsIcon = (p) => (
  <Base strokeWidth={1.7} {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </Base>
);

export const FlameIcon = (p) => (
  <Base strokeWidth={1.8} {...p}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </Base>
);

export const CheckIcon = (p) => (
  <Base strokeWidth={3} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Base>
);

export const PencilIcon = (p) => (
  <Base strokeWidth={1.8} {...p}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" />
  </Base>
);

export const TrendIcon = (p) => (
  <Base strokeWidth={1.9} {...p}>
    <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
    <path d="M16 7h6v6" />
  </Base>
);

export const SearchOffIcon = (p) => (
  <Base strokeWidth={1.5} {...p}>
    <path d="M14.4 14.4 9.6 9.6" />
    <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
    <path d="m21.5 21.5-1.4-1.4" />
    <path d="M3.9 3.9 2.5 2.5" />
    <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
  </Base>
);

export const SearchIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Base>
);

export const FilterIcon = (p) => (
  <Base strokeWidth={1.9} {...p}>
    <path d="M4 21v-7" />
    <path d="M4 10V3" />
    <path d="M12 21v-9" />
    <path d="M12 8V3" />
    <path d="M20 21v-5" />
    <path d="M20 12V3" />
    <path d="M2 14h4" />
    <path d="M10 8h4" />
    <path d="M18 16h4" />
  </Base>
);

export const StarIcon = ({ filled, ...p }) => (
  <svg
    width={p.size || 20}
    height={p.size || 20}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke={filled ? 'currentColor' : '#c3b4a6'}
    strokeWidth="1.5"
    strokeLinejoin="round"
  >
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export const CloseIcon = (p) => (
  <Base strokeWidth={2} {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Base>
);

export const AddCircleIcon = PlusIcon;

export const ImagePlaceholderIcon = (p) => (
  <Base strokeWidth={1.6} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L5 21" />
  </Base>
);
