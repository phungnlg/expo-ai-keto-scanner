import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '@/src/store/store';

export default function Paywall() {
  const router = useRouter();
  const setPremium = useStore((s) => s.setPremium);
  const purchase = async () => {
    // RevenueCat would handle: Purchases.purchasePackage(...)
    setPremium(true);
    router.back();
  };
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Unlimited scans</Text>
      <Text style={styles.bullet}>• Unlimited meal scans</Text>
      <Text style={styles.bullet}>• Custom keto goals</Text>
      <Text style={styles.bullet}>• Weekly trend insights</Text>
      <Pressable style={styles.cta} onPress={purchase}>
        <Text style={styles.ctaText}>Upgrade ($4.99 / mo)</Text>
      </Pressable>
      <Pressable onPress={() => router.back()} style={{ marginTop: 12 }}>
        <Text style={styles.muted}>Not now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24 },
  h1: { fontSize: 26, fontWeight: '700', marginBottom: 16 },
  bullet: { fontSize: 16, marginVertical: 4 },
  cta: { backgroundColor: '#1f6feb', padding: 16, borderRadius: 12, marginTop: 24 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
  muted: { textAlign: 'center', color: '#888' },
});
