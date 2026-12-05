import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function LoadingScreen({ error }: { error?: string | null }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      {error ? (
        <Text style={styles.error} accessibilityRole="alert">
          Couldn&apos;t restore your session: {error}. Restart the app to try again.
        </Text>
      ) : (
        <>
          <ActivityIndicator size="large" color="#111" />
          <Text style={styles.subtitle}>Checking your session…</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: { fontSize: 26, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666' },
  error: { color: '#b91c1c', textAlign: 'center' },
});
