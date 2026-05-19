import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '@/src/store/store';

export default function Onboarding() {
  const router = useRouter();
  const setProfile = useStore((s) => s.setProfile);
  const [goal, setGoal] = useState('20');

  const submit = () => {
    setProfile({ carbGoal: parseInt(goal || '20', 10), onboarded: true });
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Set your daily net-carb goal</Text>
      <Text style={styles.help}>Strict keto is typically 20g. Lazy keto 50g.</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={goal}
        onChangeText={setGoal}
        placeholder="20"
      />
      <Pressable style={styles.cta} onPress={submit}>
        <Text style={styles.ctaText}>Start tracking</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  h1: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  help: { color: '#666', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 14, fontSize: 18, textAlign: 'center', marginBottom: 16 },
  cta: { backgroundColor: '#1f6feb', padding: 14, borderRadius: 12 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
});
