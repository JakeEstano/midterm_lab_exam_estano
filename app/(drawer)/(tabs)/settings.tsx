import { DrawerActions, useNavigation } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/app-header';
import { SectionCard } from '@/components/section-card';
import { SettingRow } from '@/components/setting-row';
import { useAppState } from '@/contexts/app-state';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const {
    colors,
    isDarkMode,
    setDarkMode,
    pushNotifications,
    setPushNotifications,
  } = useAppState();

  const settingsPalette = isDarkMode
    ? {
        background: '#000000',
        card: '#111111',
        text: '#F5F5F5',
        mutedText: '#A3A3A3',
        border: '#262626',
        primary: '#1E90FF',
      }
    : {
        background: colors.background,
        card: colors.card,
        text: colors.text,
        mutedText: colors.mutedText,
        border: colors.border,
        primary: colors.primary,
      };

  return (
    <View style={[styles.screen, { backgroundColor: settingsPalette.background }]}> 
      <AppHeader
        title="News Feed - Fitness"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.sectionLabel, { color: settingsPalette.mutedText }]}>APP PREFERENCES</Text>
        <SectionCard style={{ backgroundColor: settingsPalette.card, borderColor: settingsPalette.border }}>
          <SettingRow
            icon="moon"
            label="Dark Mode"
            type="switch"
            switchValue={isDarkMode}
            onSwitchChange={setDarkMode}
            colorsOverride={settingsPalette}
          />
          <SettingRow
            icon="notifications"
            iconColor="#F59E0B"
            label="Push Notifications"
            type="switch"
            switchValue={pushNotifications}
            onSwitchChange={setPushNotifications}
            colorsOverride={settingsPalette}
          />
        </SectionCard>

        <Text style={[styles.sectionLabel, styles.withTopSpacing, { color: settingsPalette.mutedText }]}>SYSTEM & SUPPORT</Text>
        <SectionCard style={{ backgroundColor: settingsPalette.card, borderColor: settingsPalette.border }}>
          <SettingRow
            icon="globe-outline"
            iconColor="#16A34A"
            label="Language"
            valueText="English"
            colorsOverride={settingsPalette}
          />
          <SettingRow
            icon="help-circle-outline"
            iconColor="#2563EB"
            label="Help & Feedback"
            colorsOverride={settingsPalette}
          />
        </SectionCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  contentContainer: {
    padding: 12,
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  withTopSpacing: {
    marginTop: 14,
  },
});
