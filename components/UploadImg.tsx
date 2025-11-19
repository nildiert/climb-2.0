import { View, StyleSheet, Text } from 'react-native';

export default function UploadImg() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.dashedBox}>
        <Text style={styles.bigText}>⬆️</Text>
        <Text style={styles.caption}>Arrastra tu archivo</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>AI</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    aspectRatio: 1.2,
    backgroundColor: '#f0fdfa',
    borderRadius: 32,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  dashedBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#14b8a6',
    borderRadius: 24,
    width: '90%',
    height: '70%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bigText: {
    fontSize: 52,
  },
  caption: {
    marginTop: 12,
    fontWeight: '600',
    color: '#0f172a',
  },
  badge: {
    position: 'absolute',
    top: 24,
    right: 24,
    backgroundColor: '#f97316',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '700',
  },
});
