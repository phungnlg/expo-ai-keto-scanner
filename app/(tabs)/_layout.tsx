import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useStore } from '@/src/store/store';

export default function TabsLayout() {
  const router = useRouter();
  const onboarded = useStore((s) => s.profile.onboarded);
  const hydrate = useStore((s) => s.hydrate);
  useEffect(() => {
    hydrate().then(() => {
      if (!useStore.getState().profile.onboarded) router.replace('/onboarding');
    });
  }, [hydrate, router]);
  if (!onboarded) return null;
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#1f6feb' }}>
      <Tabs.Screen name="index" options={{ title: 'Today' }} />
      <Tabs.Screen name="scan" options={{ title: 'Scan' }} />
      <Tabs.Screen name="history" options={{ title: 'History' }} />
    </Tabs>
  );
}
