import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/TabBar';
import { useApp } from '@/lib/store';

/** The five tabs. Only signed-in people get here; everyone else goes to Welcome. */
export default function TabsLayout() {
  const { currentUser } = useApp();
  if (!currentUser) return <Redirect href="/welcome" />;

  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen name="near-you" />
      <Tabs.Screen name="requests" />
      <Tabs.Screen name="ask" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="me" />
    </Tabs>
  );
}
