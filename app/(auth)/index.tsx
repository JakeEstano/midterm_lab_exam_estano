import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Footer } from '@/components/footer';
import { useAppState } from '@/contexts/app-state';

export default function AuthWelcomeScreen() {
  const router = useRouter();
  const { setAuthenticated, colors } = useAppState();

  const handleStart = () => {
    setAuthenticated(true);
    router.replace('/(drawer)/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.centerContent}>
        <Text style={[styles.title, { color: colors.text }]}>Welcome to Fitness-Diet App</Text>
        <Ionicons name="fitness-outline" size={62} color={colors.primary} style={styles.icon} />

        <Pressable onPress={handleStart} style={[styles.button, { backgroundColor: colors.primary }]}>
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 40,
  },
  icon: {
    marginTop: 22,
    marginBottom: 36,
  },
  button: {
    width: '100%',
    maxWidth: 280,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
