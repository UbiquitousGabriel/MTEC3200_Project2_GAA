import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts, sticker } from '@/constants/theme';

import { Ionicons, type IconName } from './ui';

/** The sticker-style tab bar from the design, with the raised orange Ask button in the middle. */
const tabs: Record<string, { label: string; icon: IconName }> = {
  'near-you': { label: 'Near You', icon: 'location-outline' },
  requests: { label: 'Requests', icon: 'clipboard-outline' },
  ask: { label: 'Ask', icon: 'add' },
  messages: { label: 'Messages', icon: 'chatbubble-outline' },
  me: { label: 'Me', icon: 'person-outline' },
};

export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { bottom: Math.max(insets.bottom, 12) }]}>
      <View style={[styles.bar, sticker]}>
        {state.routes.map((route, index) => {
          const tab = tabs[route.name];
          if (!tab) return null;
          const focused = state.index === index;
          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };
          if (route.name === 'ask') {
            return (
              <Pressable key={route.key} onPress={onPress} accessibilityRole="button" accessibilityLabel="Ask for a hand" accessibilityState={{ selected: focused }} style={[styles.ask, sticker]}>
                <Ionicons name="add" size={32} color={Colors.white} />
              </Pressable>
            );
          }
          return (
            <Pressable key={route.key} onPress={onPress} accessibilityRole="tab" accessibilityLabel={tab.label} accessibilityState={{ selected: focused }} style={styles.item}>
              <View style={[styles.iconBubble, focused && { backgroundColor: Colors.ember }]}>
                <Ionicons name={tab.icon} size={22} color={focused ? Colors.white : Colors.navy} />
              </View>
              <Text style={[styles.label, focused && { color: Colors.emberDark }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 14, right: 14 },
  bar: { height: 72, borderRadius: 28, backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 4 },
  item: { width: 64, alignItems: 'center', gap: 2, paddingVertical: 4 },
  iconBubble: { width: 44, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: Fonts.label, fontSize: 11, color: Colors.navy },
  ask: { width: 62, height: 62, borderRadius: 31, backgroundColor: Colors.ember, alignItems: 'center', justifyContent: 'center', marginTop: -30 },
});
