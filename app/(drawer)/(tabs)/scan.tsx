import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/app-header';
import { useAppState } from '@/contexts/app-state';

export default function ScanScreen() {
  const navigation = useNavigation();
  const { colors } = useAppState();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <AppHeader
        title="News Feed - Fitness"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <View style={styles.centerContent}>
        <Ionicons name="scan-outline" size={72} color={colors.primary} />
        <Text style={[styles.title, { color: colors.text }]}>Scan QR Code</Text>

        <View style={[styles.frame, { borderColor: colors.primary }]} />

        <Text style={[styles.subtitle, { color: colors.mutedText }]}>Place QR code inside the frame</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    marginTop: 12,
    fontSize: 30,
    fontWeight: '800',
  },
  frame: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderStyle: 'dashed',
    borderRadius: 18,
    marginTop: 18,
  },
  subtitle: {
    marginTop: 14,
    fontSize: 15,
    fontWeight: '500',
  },
});
