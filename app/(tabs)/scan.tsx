import { useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';
import { useRouter } from 'expo-router';
import { analyzeMeal } from '@/src/ai/provider';
import { ratingFor } from '@/src/keto/rating';
import { useStore } from '@/src/store/store';

export default function Scan() {
  const router = useRouter();
  const [perm, requestPerm] = useCameraPermissions();
  const camRef = useRef<CameraView>(null);
  const [busy, setBusy] = useState(false);
  const consume = useStore((s) => s.consumeScan);
  const addEntry = useStore((s) => s.addEntry);
  const profile = useStore((s) => s.profile);
  const usage = useStore((s) => s.todayUsage());

  if (!perm) return null;
  if (!perm.granted) {
    return (
      <View style={styles.center}>
        <Pressable style={styles.cta} onPress={requestPerm}>
          <Text style={styles.ctaText}>Grant camera</Text>
        </Pressable>
      </View>
    );
  }

  const capture = async () => {
    if (!consume()) {
      router.push('/paywall');
      return;
    }
    setBusy(true);
    try {
      const shot = await camRef.current?.takePictureAsync({ quality: 0.7 });
      if (!shot) return;
      const small = await ImageManipulator.manipulateAsync(shot.uri, [{ resize: { width: 768 } }], {
        compress: 0.7,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      });
      const meal = await analyzeMeal(small.base64 ?? '');
      const remainingBefore = Math.max(0, profile.carbGoal - useStore.getState().todayNetCarbs());
      const rating = ratingFor(meal.netCarbs, remainingBefore);
      addEntry({ ...meal, rating, imageUri: shot.uri, createdAt: Date.now() });
      Alert.alert(`${meal.name}`, `Net carbs: ${meal.netCarbs.toFixed(1)} g · ${rating.toUpperCase()}`);
    } catch (e: any) {
      Alert.alert('Scan failed', String(e?.message ?? e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView ref={camRef} style={styles.cam} facing="back" />
      <Text style={styles.quota}>
        Scans today: {usage} / {useStore.getState().scanLimit()}
      </Text>
      <Pressable style={[styles.cta, busy && { opacity: 0.5 }]} disabled={busy} onPress={capture}>
        <Text style={styles.ctaText}>{busy ? 'Analyzing…' : 'Capture meal'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  cam: { flex: 1 },
  quota: { color: '#fff', textAlign: 'center', padding: 10, backgroundColor: '#0008' },
  cta: { backgroundColor: '#1f6feb', padding: 16, margin: 16, borderRadius: 12 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '700', fontSize: 16 },
});
