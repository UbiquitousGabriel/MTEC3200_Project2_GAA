import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar, Body, Button, Card, ErrorBanner, Ionicons, LabelPill, Tag, Title, Wordmark, images } from '@/components/ui';
import { Colors, Fonts, sticker } from '@/constants/theme';
import { mapRequests, useApp } from '@/lib/store';
import type { HelpRequest } from '@/lib/types';

/**
 * Near You: an illustrated map of the neighborhood with a heart pin per open request.
 * Pins show the general area only (never an address). Tap a pin to preview it.
 */
export default function NearYou() {
  const { data, currentUser, getUser, offerHelp } = useApp();
  const [size, setSize] = useState({ w: 0, h: 0 });
  // Space taken by the header (top) and the request card (bottom), so pins only go where you can see and tap them.
  const [headerBottom, setHeaderBottom] = useState(90);
  const [sheetTop, setSheetTop] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pins = useMemo(() => (data && currentUser ? mapRequests(data, currentUser.id) : []), [data, currentUser]);
  const selected: HelpRequest | undefined = pins.find((p) => p.id === selectedId) ?? pins[0];
  if (!data || !currentUser) return null;
  const helpCount = pins.filter((p) => p.ownerId !== currentUser.id).length;

  // The visible strip of map between the header and the card.
  const top = headerBottom + 40;
  const bottom = (sheetTop || size.h * 0.62) - 12;
  const usable = Math.max(bottom - top, 80);
  /** Where a pin's point goes on screen. mapX/mapY are 0–1, so they're stretched to fit the visible strip. */
  const spot = (mapX: number, mapY: number) => ({
    x: 30 + Math.min(Math.max(mapX, 0), 1) * Math.max(size.w - 60, 0),
    y: top + Math.min(Math.max((mapY - 0.2) / 0.6, 0), 1) * usable,
  });
  const you = spot(0.5, 0.5);

  async function help(request: HelpRequest) {
    setBusy(true);
    setError(null);
    const result = await offerHelp(request.id);
    setBusy(false);
    if (!result.ok) return setError(result.error);
    router.push(`/chat/${result.value}`);
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.map }} onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {/* Illustrated map: parks, water and streets drawn with rounded shapes. */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.blob, { left: -60, top: '55%', width: 230, height: 190, backgroundColor: Colors.mint }]} />
        <View style={[styles.blob, { right: -40, top: '20%', width: 200, height: 150, backgroundColor: '#D6EBC8' }]} />
        <View style={[styles.blob, { right: -80, top: '48%', width: 170, height: 300, backgroundColor: Colors.water, transform: [{ rotate: '18deg' }] }]} />
        <View style={[styles.road, { top: '38%', left: -40, right: -40, height: 24, transform: [{ rotate: '-9deg' }] }]} />
        <View style={[styles.road, { top: '68%', left: -40, right: -40, height: 18, transform: [{ rotate: '6deg' }] }]} />
        <View style={[styles.road, { left: '28%', top: -40, bottom: -40, width: 22, transform: [{ rotate: '6deg' }] }]} />
        <View style={[styles.road, { left: '70%', top: -40, bottom: -40, width: 16, transform: [{ rotate: '-4deg' }] }]} />
      </View>

      {/* You are here (center of your neighborhood). */}
      <View accessibilityLabel="You are here" style={[styles.you, { left: you.x - 23, top: you.y - 23 }]}>
        <View style={styles.youDot} />
      </View>

      {pins.map((p) => {
        const on = selected?.id === p.id;
        const mine = p.ownerId === currentUser.id;
        const w = on ? 50 : 38;
        const at = spot(p.mapX, p.mapY);
        return (
          <Pressable
            key={p.id}
            accessibilityRole="button"
            accessibilityLabel={`${p.title}, ${p.when}${mine ? ', your request' : ''}${on ? ', selected' : ''}`}
            onPress={() => setSelectedId(p.id)}
            hitSlop={8}
            style={{ position: 'absolute', left: at.x - w / 2, top: at.y - w * 1.2, zIndex: on ? 3 : 2, alignItems: 'center' }}>
            {on ? <View style={styles.pulse} /> : null}
            <View style={[styles.pin, { width: w, height: w, backgroundColor: mine ? Colors.teal : '#F26430' }]}>
              <View style={{ transform: [{ rotate: '-45deg' }] }}>
                <Ionicons name="heart" size={w * 0.45} color={Colors.white} />
              </View>
            </View>
          </Pressable>
        );
      })}

      <SafeAreaView edges={['top']} style={{ position: 'absolute', left: 14, right: 14, top: 0 }} onLayout={(e) => setHeaderBottom(e.nativeEvent.layout.y + e.nativeEvent.layout.height)}>
        <View style={[styles.header, { marginTop: 8 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Image source={images.logo} style={{ width: 28, height: 34 }} resizeMode="contain" accessibilityIgnoresInvertColors />
            <Wordmark size={22} />
          </View>
          <Text style={{ fontFamily: Fonts.label, fontSize: 13, color: Colors.slate }}>{currentUser.neighborhood}</Text>
        </View>
      </SafeAreaView>

      <View style={styles.sheetWrap} onLayout={(e) => setSheetTop(e.nativeEvent.layout.y)}>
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
  blob: { position: 'absolute', borderRadius: 120 },
  road: { position: 'absolute', backgroundColor: Colors.white, borderRadius: 12 },
  you: { position: 'absolute', width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(11,143,131,0.22)', alignItems: 'center', justifyContent: 'center' },
  youDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.teal, borderWidth: 3, borderColor: Colors.white },
  pin: { borderTopLeftRadius: 999, borderTopRightRadius: 999, borderBottomLeftRadius: 999, borderBottomRightRadius: 4, transform: [{ rotate: '45deg' }], borderWidth: 3, borderColor: Colors.navy, alignItems: 'center', justifyContent: 'center' },
  pulse: { position: 'absolute', bottom: -14, width: 80, height: 28, borderRadius: 40, borderWidth: 3, borderColor: Colors.coral, opacity: 0.6 },
  header: { ...sticker, backgroundColor: Colors.white, borderRadius: 22, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetWrap: { position: 'absolute', left: 14, right: 14, bottom: 112 },
});
