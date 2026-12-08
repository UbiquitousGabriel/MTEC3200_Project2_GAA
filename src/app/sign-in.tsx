import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { Body, Button, ErrorBanner, Field, IconButton, Screen, Title, images } from '@/components/ui';
import { Colors, Fonts } from '@/constants/theme';
import { useApp } from '@/lib/store';

export default function SignIn() {
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    setError(null);
    const result = await signIn(email, password);
    setSaving(false);
    if (!result.ok) return setError(result.error);
    router.replace('/near-you');
  }

  return (
    <Screen style={{ paddingBottom: 40 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <IconButton icon="arrow-back" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />
        <Image source={images.buddyWave} style={{ width: 110, height: 110 }} resizeMode="contain" accessibilityIgnoresInvertColors />
      </View>
      <View style={{ gap: 4 }}>
        <Title size={38}>Welcome back!</Title>
        <Body muted>Your neighbors missed you.</Body>
      </View>
      <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
      <Field label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry autoComplete="current-password" textContentType="password" onSubmitEditing={submit} />
      {error ? <ErrorBanner message={error} /> : null}
      <Button label="Sign in" onPress={submit} loading={saving} />
      <Pressable accessibilityRole="link" onPress={() => router.replace('/sign-up')} style={{ alignSelf: 'center', padding: 8 }}>
        <Body muted size={15}>
          New to HereToHelp? <Text style={{ fontFamily: Fonts.label, color: Colors.emberDark }}>Create an account</Text>
        </Body>
      </Pressable>
    </Screen>
  );
}
