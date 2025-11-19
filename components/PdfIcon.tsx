import { View, StyleSheet, Text } from 'react-native';

interface Props {
  label?: string;
}

export default function PdfIcon({ label = 'PDF' }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.ribbon}>
        <Text style={styles.ribbonText}>{label}</Text>
      </View>
      <Text style={styles.bodyText}>Reporte</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 64,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#fef2f2',
    borderWidth: 2,
    borderColor: '#f87171',
    paddingTop: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  ribbon: {
    backgroundColor: '#ef4444',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  ribbonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  bodyText: {
    fontWeight: '700',
    color: '#991b1b',
  },
});
