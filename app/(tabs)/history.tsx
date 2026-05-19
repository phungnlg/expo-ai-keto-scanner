import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { useStore } from '@/src/store/store';

export default function History() {
  const entries = useStore((s) => s.entries);
  return (
    <FlatList
      style={styles.list}
      data={entries}
      keyExtractor={(e) => String(e.createdAt)}
      renderItem={({ item }) => (
        <View style={styles.row}>
          {item.imageUri ? <Image source={{ uri: item.imageUri }} style={styles.thumb} /> : <View style={styles.thumb} />}
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.sub}>
              {item.netCarbs.toFixed(1)} net carbs · {item.calories.toFixed(0)} kcal
            </Text>
            <Text style={[styles.badge, badgeStyle(item.rating)]}>{item.rating.toUpperCase()}</Text>
          </View>
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>No meals yet.</Text>}
    />
  );
}

function badgeStyle(rating: string) {
  return rating === 'green' ? styles.green : rating === 'amber' ? styles.amber : styles.red;
}

const styles = StyleSheet.create({
  list: { backgroundColor: '#fff' },
  row: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  thumb: { width: 64, height: 64, borderRadius: 8, backgroundColor: '#eee' },
  title: { fontSize: 15, fontWeight: '600' },
  sub: { color: '#666', fontSize: 13, marginTop: 2 },
  badge: { alignSelf: 'flex-start', marginTop: 6, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, fontSize: 11, fontWeight: '700', color: '#fff' },
  green: { backgroundColor: '#2ea043' },
  amber: { backgroundColor: '#d29922' },
  red: { backgroundColor: '#cf222e' },
  empty: { padding: 32, color: '#888', textAlign: 'center' },
});
