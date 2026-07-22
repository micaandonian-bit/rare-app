import { useEffect, useRef } from 'react';
import { BottomNav } from './BottomNav';

// Full-viewport app shell: a real web app (no fake status bar, no phone
// chrome). Content scrolls; the bottom nav stays pinned to the bottom edge.
// On wide screens the app is capped to a comfortable mobile column.
export function PhoneShell({ tab, setTab, screenKey, children, overlays }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [screenKey]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 480,
        margin: '0 auto',
        height: '100dvh',
        background: '#f4f2ef',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        ref={scrollRef}
        className="scr"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          padding: 'calc(env(safe-area-inset-top) + 8px) 22px 22px',
        }}
      >
        {children}
      </div>
      <BottomNav tab={tab} setTab={setTab} />
      {overlays}
    </div>
  );
}
