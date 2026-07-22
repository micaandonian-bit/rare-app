import { ImagePlaceholderIcon } from './icons';

export function ImageSlot({ radius = 20, label = 'Foto', style, children }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: radius,
        overflow: 'hidden',
        background: 'linear-gradient(160deg,#eeece8,#e4e0da)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          color: '#9b968f',
          fontSize: 11,
          fontWeight: 500,
        }}
      >
        <ImagePlaceholderIcon size={22} />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}
