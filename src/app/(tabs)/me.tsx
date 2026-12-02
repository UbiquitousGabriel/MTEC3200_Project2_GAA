import { router } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { Avatar, Body, Button, Card, ErrorBanner, LabelPill, Screen, Tag, Title, images } from '@/components/ui';
import { Colors } from '@/constants/theme';
import { useApp } from '@/lib/store';
import type { RequestStatus } from '@/lib/types';

const statusTag: Record<RequestStatus, { label: string; tone: 'navy' | 'mint' | 'sun' }> = {
  open: { label: 'Waiting for a helper', tone: 'sun' },
  matched: { label: 'Someone is helping', tone: 'mint' },
  done: { label: 'Done', tone: 'navy' },
};

/** Me: your profile, the requests you posted, and sign out. */
export default function Me() {
  const { data, currentUser, getUser, markDone, deleteRequest, signOut, resetApp } = useApp();
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  if (!data || !currentUser) return null;

  const mine = data.requests.filter((r) => r.ownerId === currentUser.id);
  const helped = data.requests.filter((r) => r.helperId === currentUser.id);
  const chats = data.threads.filter((t) => t.askerId === currentUser.id || t.helperId === currentUser.id);

  async function run(action: () => Promise<{ ok: boolean; error?: string }>) {
    setError(null);
    const result = await action();
    if (!result.ok) setError(result.error ?? 'Something went wrong.');
  }

  async function doSignOut() {
    const result = await signOut();
    if (!result.ok) return setError(result.error);
    router.replace('/welcome');
  }

  async function doReset() {
    const result = await resetApp();
    if (!result.ok) return setError(result.error);
    router.replace('/welcome');
  }

  return (
    <Screen padded={false}>
      <Image source={images.city} style={{ width: '100%', height: 130, borderBottomWidth: 3, borderColor: Colors.navy }} resizeMode="cover" accessibilityIgnoresInvertColors />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120, gap: 16, marginTop: -46 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <Avatar name={currentUser.name} id={currentUser.id} size={92} />
          <Image source={images.buddyCheer} style={{ width: 64, height: 70 }} resizeMode="contain" accessibilityIgnoresInvertColors />
        </View>
        <View style={{ marginTop: -8 }}>
          <Title size={28}>{currentUser.name}</Title>
          <Body muted size={14}>{currentUser.neighborhood} · {currentUser.email}</Body>
        </View>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[
            { n: helped.length, label: 'helped', bg: Colors.sunTint },
            { n: mine.length, label: 'asked', bg: Colors.mint },
            { n: chats.length, label: 'chats', bg: Colors.coralTint },
          ].map((s) => (
            <View key={s.label} accessible accessibilityLabel={`${s.n} ${s.label}`} style={{ flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 20, backgroundColor: s.bg, borderWidth: 3, borderColor: Colors.navy }}>
              <Title size={24}>{s.n}</Title>
              <Body bold size={13}>{s.label}</Body>
            </View>
          ))}
        </View>

        {error ? <ErrorBanner message={error} /> : null}

        <LabelPill>My requests</LabelPill>
        {mine.length === 0 ? (
          <Card style={{ alignItems: 'center' }}>
            <Body muted style={{ textAlign: 'center' }}>You haven&apos;t asked for anything yet.</Body>
            <Button label="Ask for a hand" variant="secondary" onPress={() => router.push('/ask')} style={{ alignSelf: 'stretch' }} />
          </Card>
        ) : (
          mine.map((r) => (
            <Card key={r.id} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <Title size={19} style={{ flex: 1 }}>{r.title}</Title>
                <Tag label={statusTag[r.status].label} tone={statusTag[r.status].tone} />
              </View>
              {r.helperId ? <Body muted size={14}>Helper: {getUser(r.helperId)?.name ?? 'a neighbor'}</Body> : null}
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Button label="View" variant="secondary" onPress={() => router.push(`/request/${r.id}`)} style={{ flex: 1, minHeight: 46 }} />
                {r.status === 'matched' ? <Button label="Mark done" variant="trust" onPress={() => run(() => markDone(r.id))} style={{ flex: 1, minHeight: 46 }} /> : null}
                {r.status === 'open' ? <Button label="Remove" variant="danger" onPress={() => run(() => deleteRequest(r.id))} style={{ flex: 1, minHeight: 46 }} /> : null}
              </View>
            </Card>
          ))
        )}

        <LabelPill>Account</LabelPill>
        <Button label="Sign out" variant="secondary" icon="log-out-outline" onPress={doSignOut} />
        {confirmReset ? (
          <Card style={{ backgroundColor: Colors.coralTint }}>
            <Body bold>Erase everything on this phone?</Body>
            <Body size={14}>This deletes every account, request and chat saved in HereToHelp on this phone and brings back the demo neighbors. It can&apos;t be undone.</Body>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button label="Cancel" variant="secondary" onPress={() => setConfirmReset(false)} style={{ flex: 1, minHeight: 46 }} />
              <Button label="Erase" variant="danger" onPress={doReset} style={{ flex: 1, minHeight: 46 }} />
            </View>
          </Card>
        ) : (
          <Button label="Reset app (testing)" variant="danger" icon="trash-outline" onPress={() => setConfirmReset(true)} />
        )}
      </View>
    </Screen>
  );
}
