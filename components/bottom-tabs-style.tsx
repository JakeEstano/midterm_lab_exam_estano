import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { useAppState } from '@/contexts/app-state';

export function useBottomTabOptions() {
  const { colors } = useAppState();

  return {
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.mutedText,
    headerShown: false,
    tabBarStyle: {
      backgroundColor: colors.tabBar,
      borderTopColor: colors.border,
      height: 74,
      paddingBottom: 8,
      paddingTop: 8,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600' as const,
    },
  };
}

export function FloatingScanTab({ focused }: { color: string; focused: boolean }) {
  const { colors } = useAppState();

  return (
    <View style={[styles.scanBubble, { backgroundColor: focused ? colors.primary : '#2D8BFF' }]}>
      <Ionicons name="qr-code" size={24} color={focused ? '#FFFFFF' : '#EAF1FF'} />
    </View>
  );
}

const styles = StyleSheet.create({
  scanBubble: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#1E5BCB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 7,
  },
});
