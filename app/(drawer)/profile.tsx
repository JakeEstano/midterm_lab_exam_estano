import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/app-header';
import { Footer } from '@/components/footer';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/contexts/app-state';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  const { colors } = useAppState();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <AppHeader
        title="User Profile"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <View style={styles.content}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Ionicons name="person" size={60} color="#FFFFFF" />
        </View>
        <Text style={[styles.name, { color: colors.text }]}>Jason C. Magsino</Text>
        <Text style={[styles.email, { color: colors.mutedText }]}>jason.magsino@g.batstate-u.edu.ph</Text>

        <SectionCard style={[styles.settingsCard, { borderColor: colors.border }]}> 
          <View style={styles.settingsTitleRow}>
            <Ionicons name="settings-outline" size={20} color={colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>User Profile Settings:</Text>
          </View>
          <Text style={[styles.cardSubtitle, { color: colors.mutedText }]}>Manage account and personal data.</Text>
        </SectionCard>

        <SectionCard>
          <Pressable
            style={[styles.row, { borderBottomColor: colors.border }]}
            onPress={() => router.push('/(drawer)/account-details')}>
            <View style={styles.rowLeft}>
              <Ionicons name="information-circle-outline" size={19} color={colors.primary} />
              <Text style={[styles.rowText, { color: colors.text }]}>About</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.mutedText} />
          </Pressable>

          <View style={[styles.row, { borderBottomColor: colors.border }]}> 
            <View style={styles.rowLeft}>
              <Ionicons name="key-outline" size={19} color={colors.mutedText} />
              <Text style={[styles.rowText, { color: colors.text }]}>Account Security</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.mutedText} />
          </View>

          <View style={[styles.row, { borderBottomColor: colors.border }]}> 
            <View style={styles.rowLeft}>
              <Ionicons name="notifications-outline" size={19} color={colors.mutedText} />
              <Text style={[styles.rowText, { color: colors.text }]}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.mutedText} />
          </View>
        </SectionCard>
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 98,
    height: 98,
    borderRadius: 49,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 3,
  },
  name: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  email: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  settingsCard: {
    width: '100%',
    marginTop: 14,
    marginBottom: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#0B6DFF',
    borderRadius: 14,
  },
  settingsTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '700',
  },
  cardSubtitle: {
    marginTop: 8,
    fontSize: 13,
    marginLeft: 28,
  },
  row: {
    width: '100%',
    minHeight: 58,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderBottomWidth: 1,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
