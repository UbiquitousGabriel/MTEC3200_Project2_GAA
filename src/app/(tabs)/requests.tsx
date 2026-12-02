import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { RequestCard } from '@/components/RequestCard';
import { Body, Button, EmptyState, ErrorBanner, IconButton, Screen, Title, images } from '@/components/ui';
import { Colors } from '@/constants/theme';
import { browsableRequests, useApp } from '@/lib/store';

/**
 * Requests: one card at a time. Pass skips it (saved, so it stays skipped);
 * "I can help" matches you to it and opens a chat with the person who asked.
 */
export default function Requests() {
  const { data, currentUser, getUser, passRequest, clearPassed, offerHelp } = useApp();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'pass' | 'help' | null>(null);
  if (!data || !currentUser) return null;

  const queue = browsableRequests(data, currentUser.id);
  const current = queue[0];
  const passedCount = data.passed[currentUser.id]?.length ?? 0;

  async function pass() {
    if (!current || busy) return;
    setBusy('pass');
    setError(null);
    const result = await passRequest(current.id);
    setBusy(null);
    if (!result.ok) setError(result.error);
  }

  async function help() {
    if (!current || busy) return;
    setBusy('help');
    setError(null);
    const result = await offerHelp(current.id);
    setBusy(null);
    if (!result.ok) return setError(result.error);
    router.push(`/chat/${result.value}`);
  }

  return (
    <Screen>
      <View>
        <Title>Requests near you</Title>
        <Body muted size={14}>
          {queue.length === 0 ? 'All caught up' : `${queue.length} open ${queue.length === 1 ? 'request' : 'requests'} · newest first`}
        </Body>
      </View>

      {current ? (
        <>
          <View>
            {/* Two offset cards behind the top one: the "stack" from the design. */}
            <View style={{ position: 'absolute', left: 14, right: 14, top: 10, bottom: -10, borderRadius: 24, backgroundColor: Colors.mint, borderWidth: 3, borderColor: Colors.navy, transform: [{ rotate: '2deg' }] }} />
            <View style={{ position: 'absolute', left: 6, right: 6, top: 5, bottom: -5, borderRadius: 24, backgroundColor: Colors.sunTint, borderWidth: 3, borderColor: Colors.navy, transform: [{ rotate: '-1.5deg' }] }} />
            <RequestCard request={current} owner={getUser(current.ownerId)} />
          </View>
          {error ? <ErrorBanner message={error} /> : null}
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 24, marginTop: 8 }}>
            <IconButton icon="close" label="Pass" onPress={pass} size={68} />
            <IconButton icon="map-outline" label="Show on map" onPress={() => router.push('/near-you')} tone="mint" size={52} />
            <IconButton icon="heart" label={`I can help ${getUser(current.ownerId)?.name ?? ''}`} onPress={help} tone="ember" size={80} />
          </View>
          <Body muted size={13} style={{ textAlign: 'center' }}>
            {busy === 'help' ? 'Opening a chat…' : 'X to pass · heart to offer help'}
          </Body>
        </>
      ) : (
        <EmptyState
          image={images.buddyClipboard}
          title="No more requests right now"
          body={passedCount > 0 ? `You passed on ${passedCount}. You can look at them again, or ask for a hand yourself.` : 'When a neighbor posts a request, it shows up here.'}
          action={
            <View style={{ gap: 10, alignSelf: 'stretch' }}>
              {passedCount > 0 ? <Button label="Show them again" variant="secondary" icon="refresh-outline" onPress={clearPassed} /> : null}
              <Button label="Ask for a hand" onPress={() => router.push('/ask')} />
            </View>
          }
        />
      )}
    </Screen>
  );
}
