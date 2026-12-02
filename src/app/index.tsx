import { Redirect } from 'expo-router';

import { useApp } from '@/lib/store';

/** First route: signed-in people go to the map, everyone else to the welcome screen. */
export default function Index() {
  const { currentUser } = useApp();
  return <Redirect href={currentUser ? '/near-you' : '/welcome'} />;
}
