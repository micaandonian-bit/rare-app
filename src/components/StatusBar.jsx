import { SignalIcon, WifiIcon, BatteryIcon } from './icons';

export function StatusBar() {
  return (
    <div
      style={{
        height: 46,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 30px 0',
        fontSize: 14,
        fontWeight: 600,
        color: '#2c2926',
      }}
    >
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>9:41</span>
      <span style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  );
}
