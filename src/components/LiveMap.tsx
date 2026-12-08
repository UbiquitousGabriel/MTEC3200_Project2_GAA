import { useEffect, useRef, useState } from 'react';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { mapHtml, type MapUpdate } from '@/lib/map-html';

// The library's default props type comes out as `never` with our TypeScript version; this pins it to plain WebView props.
const MapWebView = WebView<object>;

/**
 * Phones (Expo Go): the live OpenStreetMap runs in a WebView.
 * New pins are sent in with injectJavaScript; pin taps come back through onMessage.
 * The web version is LiveMap.web.tsx.
 */
export function LiveMap({ update, onSelect }: { update: MapUpdate; onSelect: (id: string) => void }) {
  const webview = useRef<InstanceType<typeof MapWebView>>(null);
  const [ready, setReady] = useState(false);

  // Whenever the pins change, draw them on the map.
  useEffect(() => {
    if (ready) webview.current?.injectJavaScript(`window.showPins(${JSON.stringify(update)}); true;`);
  }, [ready, update]);

  return (
    <MapWebView
      ref={webview}
      originWhitelist={['*']}
      // baseUrl gives the map a web address, which OpenStreetMap's tile servers ask for.
      source={{ html: mapHtml, baseUrl: 'https://heretohelp.vercel.app' }}
      onMessage={(e: WebViewMessageEvent) => {
        const msg = JSON.parse(e.nativeEvent.data) as { type: string; id?: string };
        if (msg.type === 'ready') setReady(true);
        if (msg.type === 'select' && msg.id) onSelect(msg.id);
      }}
      style={{ flex: 1, backgroundColor: 'transparent' }}
      accessibilityLabel="Map of requests near you"
    />
  );
}
