import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppState } from '@/contexts/app-state';
import { SectionCard } from '@/components/section-card';

type PostCardProps = {
  initials: string;
  name: string;
  time: string;
  postText: string;
  likes: string;
  comments: string;
  recipeTitle?: string;
  recipeSubtitle?: string;
  onPressRecipe?: () => void;
};

export function PostCard({
  initials,
  name,
  time,
  postText,
  likes,
  comments,
  recipeTitle,
  recipeSubtitle,
  onPressRecipe,
}: PostCardProps) {
  const { colors } = useAppState();

  return (
    <SectionCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.profileMeta}>
          <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.time, { color: colors.mutedText }]}>{time}</Text>
        </View>
        <Ionicons name="ellipsis-horizontal" size={18} color={colors.mutedText} />
      </View>

      <Text style={[styles.postText, { color: colors.text }]}>{postText}</Text>

      {recipeTitle && recipeSubtitle ? (
        <Pressable
          onPress={onPressRecipe}
          style={[styles.recipeCard, { backgroundColor: colors.elevatedCard, borderColor: colors.border }]}>
          <View style={styles.recipeLeftGroup}>
            <Ionicons name="fast-food-outline" size={30} color={colors.primary} />
            <View>
              <Text style={[styles.recipeTitle, { color: colors.primary }]}>{recipeTitle}</Text>
              <Text style={[styles.recipeSubtitle, { color: colors.mutedText }]}>{recipeSubtitle}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.primary} />
        </Pressable>
      ) : null}

      <View style={[styles.statsRow, { borderBottomColor: colors.border }]}> 
        <View style={styles.likesGroup}>
          <Ionicons name="thumbs-up" size={14} color="#0B6DFF" />
          <Text style={[styles.metaText, { color: colors.primary }]}>{likes}</Text>
        </View>
        <Text style={[styles.metaText, { color: colors.mutedText }]}>{comments}</Text>
      </View>

      <View style={styles.actionsRow}>
        <View style={styles.actionItem}>
          <Ionicons name="thumbs-up-outline" size={18} color={colors.mutedText} />
          <Text style={[styles.actionLabel, { color: colors.text }]}>Like</Text>
        </View>
        <View style={styles.actionItem}>
          <Ionicons name="chatbubble-outline" size={18} color={colors.mutedText} />
          <Text style={[styles.actionLabel, { color: colors.text }]}>Comment</Text>
        </View>
        <View style={styles.actionItem}>
          <Ionicons name="share-social-outline" size={18} color={colors.mutedText} />
          <Text style={[styles.actionLabel, { color: colors.text }]}>Share</Text>
        </View>
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 0,
    borderWidth: 0,
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111827',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileMeta: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
  },
  time: {
    fontSize: 13,
    fontWeight: '500',
  },
  postText: {
    marginTop: 8,
    marginBottom: 10,
    fontSize: 16,
    lineHeight: 23,
  },
  recipeCard: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recipeTitle: {
    fontSize: 19,
    fontWeight: '700',
  },
  recipeSubtitle: {
    marginTop: 2,
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingBottom: 8,
    marginBottom: 8,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
  },
  likesGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
});
