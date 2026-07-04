import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '@/contexts/app-state';

type AppHeaderProps = {
  title: string;
  onMenuPress?: () => void;
  showMenu?: boolean;
};

export function AppHeader({ title, onMenuPress, showMenu = true }: AppHeaderProps) {
  const { colors } = useAppState();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.primary,
          paddingTop: insets.top + 10,
        },
      ]}>
      {showMenu ? (
        <Pressable onPress={onMenuPress} style={styles.menuButton}>
          <Ionicons name="menu" size={22} color="#FFFFFF" />
        </Pressable>
      ) : (
        <View style={styles.menuPlaceholder} />
      )}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 12,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  menuButton: {
    paddingVertical: 4,
    paddingRight: 8,
  },
  menuPlaceholder: {
    width: 22,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
