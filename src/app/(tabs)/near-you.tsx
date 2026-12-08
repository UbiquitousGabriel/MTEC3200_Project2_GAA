import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LiveMap } from '@/components/LiveMap';
import { Avatar, Body, Button, Card, ErrorBanner, LabelPill, Tag, Title, Wordmark, images } from '@/components/ui';
import { Colors, Fonts, sticker } from '@/constants/theme';
import { currentSpot, DEFAULT_CENTER, type Spot } from '@/lib/location';
import type { MapUpdate } from '@/lib/map-html';
import { mapRequests, useApp } from '@/lib/store';
import type { HelpRequest } from '@/lib/types';

/**
 * Near You: a live OpenStreetMap with a heart pin for each open request.
 * Pins show an approximate spot (blurred to about a block), never an address.
 * Tap a pin to preview it in the card at the bottom.
 */
export default function NearYou() {
  const { data, currentUser, getUser, offerHelp } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [you, setYou] = useState<Spot | null>(null);

  // Ask once for your location, only to center the map and show "you are here". It isn't saved.
  useEffect(() => {
    let cancelled = false;
    currentSpot().then((spot) => {
      if (!cancelled) setYou(spot);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const pins = useMemo(() => (data && currentUser ? mapRequests(data, currentUser.id) : []), [data, currentUser]);
  const selected: HelpRequest | undefined = pins.find((p) => p.id === selectedId) ?? pins[0];

  // What the map draws: one pin per request, plus you.
  const update = useMemo<MapUpdate>(
    () => ({
      type: 'pins',
      pins: pins.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, mine: p.ownerId === currentUser?.id, selected: p.id === selected?.id, label: `${p.title}, ${p.when}` })),
      you,
      center: you ?? DEFAULT_CENTER,
    }),
    [pins, selected?.id, currentUser?.id, you],
  );

  if (!data || !currentUser) return null;
  const helpCount = pins.filter((p) => p.ownerId !== currentUser.id).length;

  async function help(request: HelpRequest) {
    setBusy(true);
    setError(null);
    const result = await offerHelp(request.id);
    setBusy(false);
    if (!result.ok) return setError(result.error);
    router.push(`/chat/${result.value}`);
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.map }}>
      <View style={StyleSheet.absoluteFill}>
        <LiveMap update={update} onSelect={setSelectedId} />
      </View>

      <SafeAreaView edges={['top']} style={{ position: 'absolute', left: 14, right: 14, top: 0 }}>
        <View style={[styles.header, { marginTop: 8 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Image source={images.logo} style={{ width: 28, height: 34 }} resizeMode="contain" accessibilityIgnoresInvertColors />
            <Wordmark size={22} />
          </View>
          <Text style={{ fontFamily: Fonts.label, fontSize: 13, color: Colors.slate }}>{currentUser.neighborhood}</Text>
        </View>
      </SafeAreaView>

      <View style={styles.sheetWrap}>
        {selected ? (
          <Card raised style={{ gap: 10 }}>
            <LabelPill>{helpCount === 1 ? '1 neighbor needs a hand' : `${helpCount} neighbors need a hand`}</LabelPill>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Avatar name={getUser(selected.ownerId)?.name ?? '?'} id={selected.ownerId} size={46} />
              <View style={{ flex: 1 }}>
                <Title size={20}>{selected.title}</Title>
                <Body muted size={14}>
                  {selected.ownerId === currentUser.id ? 'Your request' : getUser(selected.ownerId)?.name} · {selected.when}
                </Body>
              </View>
              <Tag label={selected.area} tone="mint" />
            </View>
            {error ? <ErrorBanner message={error} /> : null}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Button label="Details" variant="secondary" onPress={() => router.push(`/request/${selected.id}`)} style={{ flex: 1 }} />
              {selected.ownerId !== currentUser.id ? (
                <Button label="I can help" onPress={() => help(selected)} loading={busy} style={{ flex: 1.3 }} />
              ) : null}
            </View>
          </Card>
        ) : (
          <Card raised style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Image source={images.buddyPark} style={{ width: 72, height: 72 }} resizeMode="contain" accessibilityIgnoresInvertColors />
            <View style={{ flex: 1, gap: 8 }}>
              <Title size={18}>No requests nearby yet</Title>
              <Button label="Ask for a hand" onPress={() => router.push('/ask')} />
            </View>
          </Card>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { ...sticker, backgroundColor: Colors.white, borderRadius: 22, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetWrap: { position: 'absolute', left: 14, right: 14, bottom: 112 },
});
