import { router } from 'expo-router';
import { Image, Pressable, View } from 'react-native';

import { Avatar, Body, Button, EmptyState, Screen, Title, images } from '@/components/ui';
import { Colors, sticker } from '@/constants/theme';
import { myThreads, timeAgo, useApp } from '@/lib/store';

/** Messages: one chat per matched request, newest activity first. */
export default function Messages() {
  const { data, currentUser, getUser } = useApp();
  if (!data || !currentUser) return null;
  const threads = myThreads(data, currentUser.id);

  return (
    <Screen>
      <Title>Messages</Title>
      {threads.length === 0 ? (
        <EmptyState
          image={images.buddySpeech}
          title="No messages yet"
          body="When you offer help, or someone offers to help you, your chat shows up here."
          action={<Button label="Find someone to help" onPress={() => router.push('/requests')} style={{ alignSelf: 'stretch' }} />}
        />
      ) : (
        <View style={{ gap: 10 }}>
          {threads.map((t) => {
            const otherId = t.askerId === currentUser.id ? t.helperId : t.askerId;
            const other = getUser(otherId);
            const request = data.requests.find((r) => r.id === t.requestId);
            const last = t.messages[t.messages.length - 1];
            const role = t.askerId === currentUser.id ? 'Helping you' : 'You’re helping';
            return (
              <Pressable
                key={t.id}
                accessibilityRole="button"
                accessibilityLabel={`Chat with ${other?.name ?? 'a neighbor'} about ${request?.title ?? 'a request'}`}
                onPress={() => router.push(`/chat/${t.id}`)}
                style={({ pressed }) => [{ flexDirection: 'row', gap: 12, alignItems: 'center', padding: 12, borderRadius: 24, backgroundColor: Colors.white, opacity: pressed ? 0.8 : 1 }, sticker]}>
                <Avatar name={other?.name ?? '?'} id={otherId} size={52} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                    <Body bold>{other?.name ?? 'A neighbor'}</Body>
                    <Body muted size={13}>{last ? timeAgo(last.at) : 'new'}</Body>
                  </View>
                  <Body size={13} bold style={{ color: Colors.emberDark }} numberOfLines={1}>{role} · {request?.title ?? 'Removed request'}</Body>
                  <Body muted size={14} numberOfLines={1}>{last ? `${last.fromId === currentUser.id ? 'You: ' : ''}${last.text}` : 'Say hi and plan when to meet.'}</Body>
                </View>
              </Pressable>
            );
          })}
        </View>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.mint, borderRadius: 22, padding: 10 }}>
        <Image source={images.iconHandshake} style={{ width: 48, height: 48 }} resizeMode="contain" accessibilityIgnoresInvertColors />
        <Body size={14} style={{ flex: 1 }}>
          <Body bold size={14}>Safety tip: </Body>meet somewhere public and add a buddy before you go.
        </Body>
      </View>
    </Screen>
  );
}
