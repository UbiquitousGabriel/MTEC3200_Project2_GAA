import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { Body, Button, ErrorBanner, Field, IconButton, Screen, Title, images } from '@/components/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useApp } from '@/lib/store';

/** Create an account (saved on this phone). Input → validate → save → go to the map. */
export default function SignUp() {
  const { signUp } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    setError(null);
    const result = await signUp({ name, email, neighborhood, password });
    setSaving(false);
    if (!result.ok) return setError(result.error);
    router.replace('/near-you');
  }

  return (
    <Screen style={{ paddingBottom: 40 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <IconButton icon="arrow-back" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />
        <Image source={images.buddyThumbsUp} style={{ width: 120, height: 84 }} resizeMode="contain" accessibilityIgnoresInvertColors />
      </View>
      <View style={{ gap: 4 }}>
        <Title size={36}>Join your neighbors</Title>
        <Body muted>One account lets you ask for help and offer it.</Body>
      </View>
      <Field label="First name" value={name} onChangeText={setName} placeholder="e.g. Gabriel" autoComplete="given-name" textContentType="givenName" returnKeyType="next" />
      <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
      <Field label="Neighborhood" value={neighborhood} onChangeText={setNeighborhood} placeholder="e.g. Bed-Stuy" />
      <Field label="Password (6+ characters)" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry autoComplete="new-password" textContentType="newPassword" onSubmitEditing={submit} />
      <Body muted size={13}>Your account is saved on this phone only. Neighbors see your first name and neighborhood, never your email.</Body>
      {error ? <ErrorBanner message={error} /> : null}
      <Button label="Create account" onPress={submit} loading={saving} />
      <Pressable accessibilityRole="link" onPress={() => router.replace('/sign-in')} style={{ alignSelf: 'center', padding: 8 }}>
        <Body muted size={15}>
          Already have an account? <Text style={{ fontFamily: Fonts.label, color: Colors.emberDark }}>Sign in</Text>
        </Body>
      </Pressable>
    </Screen>
  );
}
