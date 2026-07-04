import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppState } from '@/contexts/app-state';

export default function LogoutScreen() {
  const router = useRouter();
  const { setAuthenticated, colors } = useAppState();

  useEffect(() => {
    setAuthenticated(false);
    router.replace('/(auth)');
  }, [router, setAuthenticated]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
