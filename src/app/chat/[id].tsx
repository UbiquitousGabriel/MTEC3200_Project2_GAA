import { router, useLocalSearchParams } from 'expo-router';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar, Body, Button, Card, Chip, EmptyState, ErrorBanner, IconButton, Ionicons, Title, images } from '@/components/ui';
import { reportReasons } from '@/constants/report';
import { Colors, Fonts, sticker } from '@/constants/theme';
import { useApp } from '@/lib/store';

/**
 * Chat between the person who asked and the helper.
 * Safety tools stay at the top: Report (also blocks) and Bring a buddy.
 */
export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, currentUser, getUser, sendMessage, setBuddy, reportUser, markDone } = useApp();
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [panel, setPanel] = useState<'none' | 'buddy' | 'report'>('none');
  const [buddyName, setBuddyName] = useState('');
  const [reason, setReason] = useState<string | null>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const thread = data?.threads.find((t) => t.id === id);
  const messageCount = thread?.messages.length ?? 0;

  // Keep the newest message in view.
  useEffect(() => {
    const timer = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    return () => clearTimeout(timer);
  }, [messageCount]);

  if (!data || !currentUser) return null;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/messages'));

  if (!thread || (thread.askerId !== currentUser.id && thread.helperId !== currentUser.id)) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream, padding: 20, gap: 16 }}>
        <IconButton icon="arrow-back" label="Back" onPress={back} />
        <EmptyState image={images.buddySpeech} title="This chat is gone" body="The request was removed, so its chat was too." />
      </SafeAreaView>
    );
  }

  const otherId = thread.askerId === currentUser.id ? thread.helperId : thread.askerId;
  const other = getUser(otherId);
  const request = data.requests.find((r) => r.id === thread.requestId);
  const blocked = (data.blocked[currentUser.id] ?? []).includes(otherId);
  const myBuddy = thread.buddies[currentUser.id];

  async function send() {
    if (sending) return;
    setSending(true);
    setError(null);
    const result = await sendMessage(thread!.id, draft);
    setSending(false);
    if (!result.ok) return setError(result.error);
    setDraft('');
  }

  async function saveBuddy() {
    setError(null);
    if (!buddyName.trim()) return setError('Add your buddy’s name.');
    const result = await setBuddy(thread!.id, buddyName);
    if (!result.ok) return setError(result.error);
    setBuddyName('');
    setPanel('none');
  }

  async function report() {
    setError(null);
    const result = await reportUser(otherId, reason ?? '', thread!.requestId);
    if (!result.ok) return setError(result.error);
    setPanel('none');
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <IconButton icon="arrow-back" label="Back to messages" onPress={back} size={44} />
          <Avatar name={other?.name ?? '?'} id={otherId} size={44} />
          <View style={{ flex: 1 }}>
            <Title size={20}>{other?.name ?? 'A neighbor'}</Title>
            <Body muted size={13}>{other?.neighborhood ?? ''}</Body>
          </View>
          {!blocked ? (
            <Pressable accessibilityRole="button" accessibilityLabel={`Report ${other?.name ?? 'this person'}`} onPress={() => setPanel(panel === 'report' ? 'none' : 'report')} style={styles.reportBtn}>
              <Ionicons name="flag-outline" size={15} color={Colors.coralText} />
              <Text style={{ fontFamily: Fonts.label, fontSize: 13, color: Colors.coralText }}>Report</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={{ paddingHorizontal: 14, paddingTop: 12, gap: 8 }}>
          {request ? (
            <View style={[styles.requestCard, sticker]}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.label, fontSize: 10, letterSpacing: 1.6, color: Colors.emberDark }}>REQUEST</Text>
                <Body bold numberOfLines={1}>{request.title}</Body>
                <Body muted size={13}>{request.when} · {request.area}</Body>
              </View>
              {request.status === 'done' ? (
                <Body bold size={13} style={{ color: Colors.mintText }}>Done</Body>
              ) : (
                <Pressable accessibilityRole="button" onPress={async () => { const r = await markDone(request.id); if (!r.ok) setError(r.error); }} style={styles.doneBtn}>
                  <Text style={{ fontFamily: Fonts.label, fontSize: 13, color: Colors.white }}>Mark done</Text>
                </Pressable>
              )}
            </View>
          ) : null}

          {blocked ? null : myBuddy ? (
            <View style={[styles.buddyCard, { backgroundColor: Colors.tealDark, borderStyle: 'solid' }]}>
              <Ionicons name="people-outline" size={24} color={Colors.white} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.label, fontSize: 14, color: Colors.white }}>Buddy added: {myBuddy}</Text>
                <Text style={{ fontFamily: Fonts.body, fontSize: 12, color: Colors.white }}>Tell {myBuddy} when and where you&apos;re meeting.</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Remove buddy" onPress={() => setBuddy(thread.id, '')} hitSlop={8}>
                <Ionicons name="close" size={20} color={Colors.white} />
              </Pressable>
            </View>
          ) : (
            <Pressable accessibilityRole="button" onPress={() => setPanel(panel === 'buddy' ? 'none' : 'buddy')} style={styles.buddyCard}>
              <Ionicons name="people-outline" size={24} color={Colors.navy} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.label, fontSize: 14, color: Colors.navy }}>Bring a buddy</Text>
                <Text style={{ fontFamily: Fonts.body, fontSize: 12, color: Colors.navy }}>Name someone you trust before you meet</Text>
              </View>
              <Ionicons name={panel === 'buddy' ? 'chevron-up' : 'chevron-down'} size={20} color={Colors.navy} />
            </Pressable>
          )}

          {panel === 'buddy' ? (
            <Card>
              <TextInput accessibilityLabel="Buddy's name" value={buddyName} onChangeText={setBuddyName} placeholder="Your buddy's name, e.g. Jordan" placeholderTextColor="#8A8F99" style={styles.input} />
              <Button label="Add buddy" variant="trust" onPress={saveBuddy} />
            </Card>
          ) : null}

          {panel === 'report' ? (
            <Card>
              <Body bold>Why are you reporting {other?.name ?? 'this person'}?</Body>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {reportReasons.map((r) => <Chip key={r} label={r} selected={reason === r} onPress={() => setReason(r)} />)}
              </View>
              <Body muted size={13}>Reporting also blocks them: you won&apos;t see their requests or messages.</Body>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Button label="Cancel" variant="secondary" onPress={() => setPanel('none')} style={{ flex: 1, minHeight: 46 }} />
                <Button label="Report" variant="danger" onPress={report} style={{ flex: 1, minHeight: 46 }} />
              </View>
            </Card>
          ) : null}

          {error ? <ErrorBanner message={error} /> : null}
        </View>

        <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={{ padding: 14, gap: 8 }}>
          {thread.messages.length === 0 ? (
            <Body muted style={{ textAlign: 'center', marginTop: 12 }}>Say hi to {other?.name ?? 'your neighbor'} and plan when and where to meet.</Body>
          ) : null}
          {thread.messages.map((m) => {
            const mineMsg = m.fromId === currentUser.id;
            return (
              <View key={m.id} style={[styles.bubble, mineMsg ? styles.mine : styles.theirs]}>
                <Text style={{ fontFamily: Fonts.body, fontSize: 15, lineHeight: 21, color: mineMsg ? Colors.white : Colors.navy }}>{m.text}</Text>
              </View>
            );
          })}
        </ScrollView>

        {blocked ? (
          <View style={{ padding: 14 }}>
            <ErrorBanner message={`You reported ${other?.name ?? 'this person'}. This chat is closed.`} />
          </View>
        ) : (
          <View style={styles.composer}>
            <TextInput
              accessibilityLabel="Message"
              value={draft}
              onChangeText={setDraft}
              placeholder="Write a message…"
              placeholderTextColor="#8A8F99"
              style={[styles.input, { flex: 1 }]}
              onSubmitEditing={send}
              returnKeyType="send"
              maxLength={1000}
            />
            <IconButton icon="send" label="Send" onPress={send} tone="ember" size={50} />
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: Colors.white, borderBottomWidth: 3, borderColor: Colors.navy },
  reportBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40, paddingHorizontal: 12, borderRadius: 999, borderWidth: 2, borderColor: Colors.coralText, backgroundColor: Colors.white },
  requestCard: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.white, borderRadius: 22, padding: 12 },
  doneBtn: { minHeight: 40, paddingHorizontal: 14, borderRadius: 999, backgroundColor: Colors.navy, justifyContent: 'center' },
  buddyCard: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 22, padding: 12, backgroundColor: Colors.mint, borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.tealDark },
  input: { minHeight: 48, borderRadius: 18, borderWidth: 2, borderColor: Colors.line, backgroundColor: Colors.white, paddingHorizontal: 16, fontFamily: Fonts.body, fontSize: 16, color: Colors.navy },
  bubble: { maxWidth: '80%', paddingHorizontal: 14, paddingVertical: 10, borderWidth: 2, borderColor: Colors.navy },
  mine: { alignSelf: 'flex-end', backgroundColor: Colors.tealDark, borderRadius: 20, borderBottomRightRadius: 6 },
  theirs: { alignSelf: 'flex-start', backgroundColor: Colors.white, borderRadius: 20, borderBottomLeftRadius: 6 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: Colors.white, borderTopWidth: 3, borderColor: Colors.navy },
});
