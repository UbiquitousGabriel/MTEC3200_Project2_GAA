import { useEffect, useRef, useState } from 'react';

import { mapHtml, type MapUpdate } from '@/lib/map-html';

/**
 * Web (the Vercel link): the live OpenStreetMap runs in an iframe.
 * New pins are sent in with postMessage; pin taps come back the same way.
 * The phone version is LiveMap.tsx.
 */
export function LiveMap({ update, onSelect }: { update: MapUpdate; onSelect: (id: string) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);

  // Listen for "ready" and pin taps from the map.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      const msg = JSON.parse(e.data) as { type: string; id?: string };
      if (msg.type === 'ready') setReady(true);
      if (msg.type === 'select' && msg.id) onSelect(msg.id);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [onSelect]);

  // Whenever the pins change, draw them on the map.
  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage(JSON.stringify(update), '*');
  }, [ready, update]);

  return <iframe ref={frame} srcDoc={mapHtml} title="Map of requests near you" style={{ border: 0, width: '100%', height: '100%', display: 'block' }} />;
}
