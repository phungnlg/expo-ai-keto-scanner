import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export function MacroRing({ value, goal, label }: { value: number; goal: number; label: string }) {
  const r = 70; const cx = 90; const cy = 90;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, value / Math.max(1, goal));
  const color = pct < 0.7 ? '#2ea043' : pct < 1 ? '#d29922' : '#cf222e';
  return (
    <View style={styles.wrap}>
      <Svg width={180} height={180}>
        <Circle cx={cx} cy={cy} r={r} stroke="#eee" strokeWidth={14} fill="none" />
        <Circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={color}
          strokeWidth={14}
          strokeDasharray={`${circ * pct} ${circ}`}
          strokeLinecap="round"
          fill="none"
          transform={`rotate(-90 ${cx} ${cy})`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.value}>{value.toFixed(0)}g</Text>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.goal}>of {goal}g</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  center: { position: 'absolute', alignItems: 'center' },
  value: { fontSize: 26, fontWeight: '800' },
  label: { color: '#666', fontSize: 12 },
  goal: { color: '#888', fontSize: 11, marginTop: 2 },
});
