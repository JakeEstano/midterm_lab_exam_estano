import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '@/components/app-header';
import { PostCard } from '@/components/post-card';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/contexts/app-state';

export default function NewsFeedScreen() {
  const { colors } = useAppState();
  const navigation = useNavigation();
  const router = useRouter();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <AppHeader
        title="News Feed - Fitness"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <SectionCard style={styles.composerCard}>
          <View style={[styles.composerTopRow, { borderBottomColor: colors.border }]}> 
            <View style={[styles.composerAvatar, { backgroundColor: colors.primary }]}>
              <Ionicons name="person" size={20} color="#FFFFFF" />
            </View>
            <Pressable style={[styles.mindInput, { backgroundColor: colors.elevatedCard }]}> 
              <Text style={[styles.mindText, { color: colors.mutedText }]}>What&apos;s on your mind, Jason?</Text>
            </Pressable>
          </View>

          <View style={styles.composerActions}>
            <View style={styles.actionPill}>
              <Ionicons name="videocam" size={16} color="#E11D48" />
              <Text style={[styles.actionText, { color: colors.text }]}>Live</Text>
            </View>
            <View style={styles.actionPill}>
              <Ionicons name="image" size={16} color="#16A34A" />
              <Text style={[styles.actionText, { color: colors.text }]}>Photo</Text>
            </View>
            <View style={styles.actionPill}>
              <Ionicons name="happy" size={16} color="#EAB308" />
              <Text style={[styles.actionText, { color: colors.text }]}>Feeling</Text>
            </View>
          </View>
        </SectionCard>

        <PostCard
          initials="CP"
          name="Chef Pinoy"
          time="2 hrs ago"
          postText="Sharing my top-secret Healthy Bowl recipe today! Best for breakfast or post-workout meals. 🥗🥑"
          likes="124 Likes"
          comments="42 Comments"
          recipeTitle="Special Healthy Recipe"
          recipeSubtitle="Click to view details and ingredients"
          onPressRecipe={() => router.push('/(drawer)/(tabs)/details')}
        />

        <PostCard
          initials="MS"
          name="Maria Santos"
          time="5 hrs ago"
          postText="Just finished my 5K morning run around the campus! Feels so refreshing. Keep moving guys! 🏃‍♀️💨"
          likes="89 Likes"
          comments="12 Comments"
        />

        <PostCard
          initials="FG"
          name="Fitness Guide"
          time="Yesterday"
          postText="Quick reminder: Drinking water before meals helps boost metabolism by 24-30% over a period of 1-1.5 hrs. Stay hydrated! 💧"
          likes="310 Likes"
          comments="95 Comments"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 16,
  },
  composerCard: {
    borderRadius: 0,
    borderWidth: 0,
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    marginBottom: 12,
    paddingHorizontal: 24,
    paddingVertical: 25,
  },
  composerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 10,
  },
  composerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mindInput: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  mindText: {
    fontSize: 14,
    fontWeight: '500',
  },
  composerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
