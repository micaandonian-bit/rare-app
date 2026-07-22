import { useEffect, useRef } from 'react';
import { StatusBar } from './StatusBar';
import { BottomNav } from './BottomNav';

export function PhoneShell({ tab, setTab, screenKey, children, overlays }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [screenKey]);

  return (
    <div
      style={{
        width: 392,
        height: 844,
        background: '#f4f2ef',
        borderRadius: 46,
        boxShadow: '0 30px 70px rgba(70,55,42,.28)',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(44,41,38,.06)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <StatusBar />
      <div ref={scrollRef} className="scr" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '6px 22px 112px' }}>
        {children}
      </div>
      <BottomNav tab={tab} setTab={setTab} />
      {overlays}
    </div>
  );
}
