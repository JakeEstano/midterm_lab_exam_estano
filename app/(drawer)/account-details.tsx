import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Footer } from '@/components/footer';
import { useAppState } from '@/contexts/app-state';

export default function AccountDetailsScreen() {
  const router = useRouter();
  const { colors } = useAppState();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <Pressable
        onPress={() => router.replace('/(drawer)/profile')}
        style={[
          styles.backRow,
          {
            borderBottomColor: colors.border,
            backgroundColor: colors.primary,
            paddingTop: insets.top + 10,
          },
        ]}>
        <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
        <Text style={styles.backText}>Back Account Details</Text>
      </Pressable>

      <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.primary }]}>Detailed Account Info</Text>

        <View style={[styles.row, { borderTopColor: colors.border }]}> 
          <Text style={[styles.label, { color: colors.mutedText }]}>SR-Code:</Text>
          <Text style={[styles.value, { color: colors.text }]}>15-96819</Text>
        </View>

        <View style={[styles.row, { borderTopColor: colors.border }]}> 
          <Text style={[styles.label, { color: colors.mutedText }]}>Full name:</Text>
          <Text style={[styles.value, { color: colors.text }]}>Jason Cabalag Magsino</Text>
        </View>

        <View style={[styles.row, { borderTopColor: colors.border }]}> 
          <Text style={[styles.label, { color: colors.mutedText }]}>Account Status:</Text>
          <Text style={[styles.value, { color: colors.text }]}>Enrolled</Text>
        </View>

        <View style={[styles.row, { borderTopColor: colors.border }]}> 
          <Text style={[styles.label, { color: colors.mutedText }]}>Course:</Text>
          <Text style={[styles.value, { color: colors.text }]}>Bachelor of Science in Information Technology (BSIT)</Text>
        </View>

        <View style={[styles.row, { borderTopColor: colors.border }]}> 
          <Text style={[styles.label, { color: colors.mutedText }]}>Address:</Text>
          <Text style={[styles.value, { color: colors.text }]}>Brgy. Reparo, Sitio Tampisaw Nasugbu Batangas</Text>
        </View>
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginLeft: 2,
  },
  infoCard: {
    margin: 12,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 10,
  },
  row: {
    borderTopWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  value: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '600',
  },
});
