import { View, StyleSheet, Text } from 'react-native';

interface Props {
  label?: string;
}

export default function FileIcon({ label = 'CSV' }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.fold} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 64,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#ecfeff',
    borderWidth: 2,
    borderColor: '#06b6d4',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 8,
    overflow: 'hidden',
  },
  fold: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 22,
    height: 22,
    backgroundColor: '#cffafe',
    borderBottomLeftRadius: 10,
  },
  text: {
    fontWeight: '700',
    color: '#0f172a',
  },
});
