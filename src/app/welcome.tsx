import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';

import { Body, Button, Hand, Ionicons, LabelPill, Screen, Wordmark, images, type IconName } from '@/components/ui';
import { Colors, Fonts } from '@/constants/theme';

const steps: { icon: IconName; title: string; body: string }[] = [
  { icon: 'heart', title: 'Ask for a hand', body: 'Post what you need, near your block' },
  { icon: 'people-outline', title: "Help when you're free", body: 'See who nearby could use you today' },
  { icon: 'shield-checkmark-outline', title: 'Meet up safely', body: 'Chat first and bring a buddy' },
];

/** Welcome: one action (Get started). No "I need help / I can help" choice: testing showed it was a false choice. */
export default function Welcome() {
  return (
    <Screen style={{ paddingBottom: 32 }}>
      <Image source={images.hero} style={{ width: '100%', height: 200, borderRadius: 28, borderWidth: 3, borderColor: Colors.navy }} resizeMode="cover" accessibilityLabel="Buddy the mascot fist-bumping an older neighbor in the park" />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Image source={images.logo} style={{ width: 54, height: 66 }} resizeMode="contain" accessibilityIgnoresInvertColors />
        <View>
          <Wordmark size={36} />
          <Text style={{ fontFamily: Fonts.label, fontSize: 10, letterSpacing: 2.4, color: Colors.navy }}>A VOLUNTEERING APP</Text>
        </View>
      </View>
      <Hand size={21}>Help people nearby. Make your community kinder, together.</Hand>
      <LabelPill>How it works</LabelPill>
      <View style={{ gap: 12 }}>
        {steps.map((s) => (
          <View key={s.title} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.mint, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={s.icon} size={22} color={Colors.tealDark} />
            </View>
            <View style={{ flex: 1 }}>
              <Body bold>{s.title}</Body>
              <Body muted size={14}>{s.body}</Body>
            </View>
          </View>
        ))}
      </View>
      <View style={{ flex: 1 }} />
      <Button label="Get started" onPress={() => router.push('/sign-up')} />
      <Pressable accessibilityRole="link" onPress={() => router.push('/sign-in')} style={{ alignSelf: 'center', padding: 8 }}>
        <Body muted size={15}>
          Already have an account? <Text style={{ fontFamily: Fonts.label, color: Colors.emberDark }}>Sign in</Text>
        </Body>
      </Pressable>
    </Screen>
  );
}
