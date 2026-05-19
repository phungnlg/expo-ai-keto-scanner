import { StyleSheet, Text, View } from 'react-native';
import { useStore } from '@/src/store/store';
import { todayTotals } from '@/src/util/totals';
import { MacroRing } from '@/src/ui/MacroRing';

export default function Today() {
  const profile = useStore((s) => s.profile);
  const entries = useStore((s) => s.entries);
  const totals = todayTotals(entries);
  const remaining = Math.max(0, profile.carbGoal - totals.netCarbs);
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Today</Text>
      <MacroRing value={totals.netCarbs} goal={profile.carbGoal} label="Net carbs" />
      <View style={styles.row}>
        <Cell k="Remaining" v={`${remaining.toFixed(0)} g`} />
        <Cell k="Calories" v={`${totals.calories.toFixed(0)}`} />
      </View>
      <View style={styles.row}>
        <Cell k="Fat" v={`${totals.fat.toFixed(0)} g`} />
        <Cell k="Protein" v={`${totals.protein.toFixed(0)} g`} />
      </View>
    </View>
  );
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <View style={styles.cell}>
      <Text style={styles.cellK}>{k}</Text>
      <Text style={styles.cellV}>{v}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  h1: { fontSize: 26, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 12, marginTop: 12 },
  cell: { flex: 1, padding: 14, borderRadius: 12, backgroundColor: '#f4f6f8' },
  cellK: { color: '#666', fontSize: 12 },
  cellV: { fontSize: 20, fontWeight: '600', marginTop: 4 },
});
