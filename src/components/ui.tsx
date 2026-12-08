import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import {
  ActivityIndicator,
  Image,
  type ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Fonts, Radius, sticker } from '@/constants/theme';
import type { Category } from '@/lib/types';

/** Shared building blocks. Each one follows the HereToHelp brand guide. */

export type IconName = ComponentProps<typeof Ionicons>['name'];
export { Ionicons };

// ---------- Layout ----------

export function Screen({ children, scroll = true, padded = true, style }: { children: ReactNode; scroll?: boolean; padded?: boolean; style?: ViewStyle }) {
  const inner = [padded && styles.padded, style];
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView contentContainerStyle={[{ flexGrow: 1, gap: 16 }, ...inner]} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          <View style={[{ flex: 1, gap: 16 }, ...inner]}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Card({ children, raised, style }: { children: ReactNode; raised?: boolean; style?: ViewStyle | ViewStyle[] }) {
  return <View style={[styles.card, raised && sticker, style]}>{children}</View>;
}

// ---------- Text ----------

export function Title({ children, size = 32, style }: { children: ReactNode; size?: number; style?: TextStyle }) {
  return <Text accessibilityRole="header" style={[{ fontFamily: Fonts.display, fontSize: size, lineHeight: size * 1.1, color: Colors.navy }, style]}>{children}</Text>;
}

export function Body({ children, muted, bold, size = 16, style, numberOfLines }: { children: ReactNode; muted?: boolean; bold?: boolean; size?: number; style?: TextStyle; numberOfLines?: number }) {
  return (
    <Text numberOfLines={numberOfLines} style={[{ fontFamily: bold ? Fonts.bodyBold : Fonts.body, fontSize: size, lineHeight: size * 1.45, color: muted ? Colors.slate : Colors.navy }, style]}>
      {children}
    </Text>
  );
}

export function Hand({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return <Text style={{ fontFamily: Fonts.hand, fontSize: size, lineHeight: size * 1.25, color: Colors.navy }}>{children}</Text>;
}

/** Peach pill with spaced capitals. Labels a section, never a button. */
export function LabelPill({ children }: { children: string }) {
  return (
    <View style={styles.labelPill}>
      <Text style={styles.labelPillText}>{children.toUpperCase()}</Text>
    </View>
  );
}

/** The two-tone wordmark: "HereTo" navy, "Help" ember. */
export function Wordmark({ size = 24 }: { size?: number }) {
  return (
    <Text style={{ fontFamily: Fonts.display, fontSize: size, lineHeight: size * 1.05, color: Colors.navy }}>
      HereTo<Text style={{ color: Colors.ember }}>Help</Text>
    </Text>
  );
}

// ---------- Buttons ----------

type ButtonVariant = 'primary' | 'secondary' | 'trust' | 'danger';

export function Button({ label, onPress, variant = 'primary', icon, loading, disabled, accessibilityHint, style }: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  accessibilityHint?: string;
  style?: ViewStyle;
}) {
  const v = buttonVariants[variant];
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: v.bg, borderColor: v.border },
        variant === 'primary' && sticker,
        pressed && { transform: [{ translateY: variant === 'primary' ? 3 : 1 }], boxShadow: variant === 'primary' ? `0px 2px 0px ${Colors.navy}` : undefined },
        inactive && { opacity: 0.55 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={20} color={v.text} /> : null}
          <Text style={[styles.buttonText, { color: v.text }]}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

const buttonVariants: Record<ButtonVariant, { bg: string; text: string; border: string }> = {
  primary: { bg: Colors.ember, text: Colors.white, border: Colors.navy },
  secondary: { bg: Colors.white, text: Colors.navy, border: Colors.navy },
  trust: { bg: Colors.tealDark, text: Colors.white, border: Colors.navy },
  danger: { bg: Colors.white, text: Colors.coralText, border: Colors.coralText },
};

/** Round icon-only button (back, close, filters). Always has a spoken label. */
export function IconButton({ icon, label, onPress, tone = 'light', size = 46 }: { icon: IconName; label: string; onPress: () => void; tone?: 'light' | 'ember' | 'mint'; size?: number }) {
  const bg = tone === 'ember' ? Colors.ember : tone === 'mint' ? Colors.mint : Colors.white;
  const color = tone === 'ember' ? Colors.white : Colors.navy;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, borderWidth: 3, borderColor: Colors.navy, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.75 : 1 }]}>
      <Ionicons name={icon} size={size * 0.46} color={color} />
    </Pressable>
  );
}

/** Selectable pill: categories, "when", report reasons. */
export function Chip({ label, selected, onPress, image }: { label: string; selected: boolean; onPress: () => void; image?: ImageSourcePropType }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={[styles.chip, image ? { flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 8 } : null, selected ? { backgroundColor: Colors.navy, borderColor: Colors.navy } : { backgroundColor: Colors.white, borderColor: Colors.line }]}>
      {image ? <Image source={image} style={{ width: 28, height: 28 }} resizeMode="contain" accessibilityIgnoresInvertColors /> : null}
      <Text style={[styles.chipText, { color: selected ? Colors.white : Colors.navy }]}>{label}</Text>
    </Pressable>
  );
}

// ---------- Small info pieces ----------

type TagTone = 'coral' | 'mint' | 'sun' | 'navy';
const tagTones: Record<TagTone, { bg: string; text: string }> = {
  coral: { bg: Colors.coralTint, text: Colors.coralText },
  mint: { bg: Colors.mint, text: Colors.mintText },
  sun: { bg: Colors.sunTint, text: Colors.sunText },
  navy: { bg: Colors.navy, text: Colors.white },
};

export function Tag({ label, tone }: { label: string; tone: TagTone }) {
  const t = tagTones[tone];
  return (
    <View style={[styles.tag, { backgroundColor: t.bg }]}>
      <Text style={[styles.tagText, { color: t.text }]}>{label}</Text>
    </View>
  );
}

const avatarFills = [Colors.mint, Colors.sunTint, Colors.coralTint];

export function Avatar({ name, id, size = 48 }: { name: string; id: string; size?: number }) {
  const sum = Array.from(id).reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return (
    <View accessible={false} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: avatarFills[sum % avatarFills.length], borderWidth: 3, borderColor: Colors.navy, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: Fonts.display, fontSize: size * 0.4, lineHeight: size * 0.5, color: Colors.navy }}>{(name[0] ?? '?').toUpperCase()}</Text>
    </View>
  );
}

// ---------- Forms ----------

export function Field({ label, error, ...input }: TextInputProps & { label: string; error?: string | null }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#8A8F99"
        {...input}
        style={[styles.input, input.multiline && { height: 96, paddingTop: 14, textAlignVertical: 'top' }, error ? { borderColor: Colors.coralText } : null, input.style]}
      />
    </View>
  );
}

// ---------- States ----------

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View accessibilityRole="alert" style={styles.errorBanner}>
      <Ionicons name="alert-circle-outline" size={22} color={Colors.coralText} />
      <Text style={styles.errorText}>{message}</Text>
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} hitSlop={8}>
          <Text style={[styles.errorText, { textDecorationLine: 'underline' }]}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyState({ image, title, body, action }: { image: ImageSourcePropType; title: string; body: string; action?: ReactNode }) {
  return (
    <View style={styles.empty}>
      <Image source={image} style={{ width: 130, height: 140 }} resizeMode="contain" accessibilityIgnoresInvertColors />
      <Title size={22} style={{ textAlign: 'center' }}>{title}</Title>
      <Body muted style={{ textAlign: 'center' }}>{body}</Body>
      {action}
    </View>
  );
}

/** Brand art from assets/brand (see docs/brand/README.md for where each one is used). */
export const images = {
  logo: require('@/assets/brand/logo-mark.png'),
  logoWhite: require('@/assets/brand/logo-white.png'),
  hero: require('@/assets/brand/scene-fistbump.jpg'),
  city: require('@/assets/brand/scene-brownstones.jpg'),
  buddyWave: require('@/assets/brand/buddy-wave.png'),
  buddyPhone: require('@/assets/brand/buddy-phone.png'),
  buddyHeart: require('@/assets/brand/buddy-heart.png'),
  buddyClipboard: require('@/assets/brand/buddy-clipboard.png'),
  buddyCheer: require('@/assets/brand/buddy-cheer.png'),
  buddyPark: require('@/assets/brand/buddy-park.png'),
  buddySpeech: require('@/assets/brand/buddy-speech.png'),
  buddyRest: require('@/assets/brand/buddy-rest.png'),
  iconPin: require('@/assets/brand/icon-pin.png'),
  iconChat: require('@/assets/brand/icon-chat.png'),
  iconGroup: require('@/assets/brand/icon-group.png'),
  iconHandshake: require('@/assets/brand/icon-handshake.png'),
  iconChecklist: require('@/assets/brand/icon-checklist.png'),
  iconBell: require('@/assets/brand/icon-bell.png'),
};

/** One sticker per kind of help, shown on request cards and the Ask form. */
export const categoryArt: Record<Category, ImageSourcePropType> = {
  Errands: require('@/assets/brand/cat-errands.png'),
  Moving: require('@/assets/brand/cat-moving.png'),
  Tech: require('@/assets/brand/cat-tech.png'),
  Pets: require('@/assets/brand/cat-pets.png'),
  Rides: require('@/assets/brand/cat-rides.png'),
  Other: require('@/assets/brand/cat-other.png'),
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  padded: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 120 },
  card: { backgroundColor: Colors.white, borderRadius: Radius.card, padding: 16, gap: 10 },
  labelPill: { alignSelf: 'flex-start', backgroundColor: Colors.peach, borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 5 },
  labelPillText: { fontFamily: Fonts.label, fontSize: 11, letterSpacing: 1.6, color: Colors.navy },
  button: { minHeight: 54, borderRadius: Radius.pill, borderWidth: 3, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 20 },
  buttonText: { fontFamily: Fonts.button, fontSize: 19 },
  chip: { minHeight: 44, borderRadius: Radius.pill, borderWidth: 2, paddingHorizontal: 16, justifyContent: 'center' },
  chipText: { fontFamily: Fonts.label, fontSize: 14 },
  tag: { borderRadius: Radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  tagText: { fontFamily: Fonts.label, fontSize: 12 },
  fieldLabel: { fontFamily: Fonts.label, fontSize: 14, color: Colors.navy, paddingLeft: 6 },
  input: { minHeight: 52, borderRadius: Radius.input, borderWidth: 2, borderColor: Colors.line, backgroundColor: Colors.white, paddingHorizontal: 16, fontFamily: Fonts.body, fontSize: 16, color: Colors.navy },
  errorBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.coralTint, borderRadius: Radius.input, padding: 12, flexWrap: 'wrap' },
  errorText: { flex: 1, fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.coralText },
  empty: { alignItems: 'center', gap: 10, padding: 24, backgroundColor: Colors.paper, borderRadius: Radius.sheet, borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.line },
});
