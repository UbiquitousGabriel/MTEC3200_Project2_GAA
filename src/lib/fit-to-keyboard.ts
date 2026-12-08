/**
 * Web only (the Vercel link): phone browsers cover the bottom of the page with the
 * keyboard instead of shrinking it, so the chat box would hide behind the keys.
 * This keeps the app exactly as tall as the part of the screen you can see.
 * On phones in Expo Go, KeyboardAvoidingView does this job instead (fit-to-keyboard.native.ts).
 */
export function fitToKeyboard(): () => void {
  if (typeof window === 'undefined' || !window.visualViewport) return () => {};
  const viewport = window.visualViewport;

  // Ask Android Chrome to shrink the page when the keyboard opens.
  const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (meta && !meta.content.includes('interactive-widget')) meta.content += ', interactive-widget=resizes-content';

  // iPhone Safari ignores that, so size the app to the visible area ourselves.
  const fit = () => {
    const height = `${Math.round(viewport.height)}px`;
    document.documentElement.style.height = height;
    document.body.style.height = height;
    const root = document.getElementById('root');
    if (root) root.style.height = height;
    window.scrollTo(0, 0);
  };
  fit();
  viewport.addEventListener('resize', fit);
  return () => viewport.removeEventListener('resize', fit);
}
